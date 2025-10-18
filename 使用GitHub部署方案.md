# 使用 GitHub 部署小程序方案

## ❌ GitHub 不能直接用作小程序后端

**原因：**
- GitHub Pages 只支持静态网站（HTML/CSS/JS）
- 不支持后端API（Node.js/Python/Java等）
- 不支持数据库
- 微信小程序要求 HTTPS 域名，GitHub Pages 的域名无法在微信公众平台配置

---

## ✅ GitHub 可以用来做什么

### 1. 代码托管和版本管理
```bash
# 初始化 Git 仓库
cd d:\simple_try\sjtucommunity
git init

# 添加远程仓库
git remote add origin https://github.com/你的用户名/sjtucommunity.git

# 提交代码
git add .
git commit -m "初始提交"
git push -u origin main
```

**好处：**
- ✅ 代码备份
- ✅ 版本控制
- ✅ 团队协作
- ✅ 代码审查

---

## 🚀 推荐方案：GitHub + 免费部署平台

### 方案1：GitHub + Vercel（推荐）

#### **特点：**
- ✅ 完全免费
- ✅ 自动部署
- ✅ 提供免费 HTTPS 域名
- ✅ 支持 Node.js 后端
- ✅ 可以绑定自定义域名

#### **步骤：**

**1. 创建后端项目**
```bash
# 在项目中创建 api 目录
mkdir api
cd api

# 创建 package.json
npm init -y

# 安装依赖
npm install express cors
```

**2. 创建简单的后端 API**
创建 `api/index.js`：
```javascript
const express = require('express')
const cors = require('cors')
const app = express()

app.use(cors())
app.use(express.json())

// 获取帖子列表
app.get('/api/posts', (req, res) => {
  res.json({
    code: 200,
    data: [
      {
        id: 1,
        username: '张同学',
        content: '今天天气真不错',
        likes: 42,
        comments: 12
      }
    ]
  })
})

// 发布帖子
app.post('/api/posts', (req, res) => {
  console.log('收到帖子:', req.body)
  res.json({
    code: 200,
    message: '发布成功'
  })
})

// Vercel 需要导出
module.exports = app

// 本地开发
if (require.main === module) {
  app.listen(3000, () => {
    console.log('服务器运行在 http://localhost:3000')
  })
}
```

**3. 创建 Vercel 配置**
创建 `vercel.json`：
```json
{
  "version": 2,
  "builds": [
    {
      "src": "api/index.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "api/index.js"
    }
  ]
}
```

**4. 部署到 Vercel**
```bash
# 安装 Vercel CLI
npm install -g vercel

# 登录
vercel login

# 部署
vercel

# 部署到生产环境
vercel --prod
```

**5. 获取域名**
```
部署成功后会得到：
https://你的项目名.vercel.app
```

**6. 在微信公众平台配置域名**
```
request合法域名：https://你的项目名.vercel.app
```

---

### 方案2：GitHub + Netlify

#### **特点：**
- ✅ 免费
- ✅ 自动部署
- ✅ 提供 HTTPS 域名
- ✅ 支持 Serverless Functions

#### **步骤：**

**1. 创建 Netlify Functions**
创建 `netlify/functions/posts.js`：
```javascript
exports.handler = async (event, context) => {
  // 处理 GET 请求
  if (event.httpMethod === 'GET') {
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({
        code: 200,
        data: [
          {
            id: 1,
            username: '张同学',
            content: '今天天气真不错',
            likes: 42
          }
        ]
      })
    }
  }
  
  // 处理 POST 请求
  if (event.httpMethod === 'POST') {
    const data = JSON.parse(event.body)
    return {
      statusCode: 200,
      body: JSON.stringify({
        code: 200,
        message: '发布成功'
      })
    }
  }
}
```

**2. 创建 netlify.toml**
```toml
[build]
  functions = "netlify/functions"

[[redirects]]
  from = "/api/*"
  to = "/.netlify/functions/:splat"
  status = 200
```

**3. 部署**
```bash
# 安装 Netlify CLI
npm install -g netlify-cli

# 登录
netlify login

# 部署
netlify deploy --prod
```

---

### 方案3：GitHub + Railway（推荐有数据库需求）

#### **特点：**
- ✅ 免费额度（每月500小时）
- ✅ 支持数据库（PostgreSQL/MySQL/MongoDB）
- ✅ 自动部署
- ✅ 提供 HTTPS 域名

#### **步骤：**

**1. 访问 Railway**
```
https://railway.app/
```

**2. 连接 GitHub 仓库**
```
1. 登录 Railway
2. New Project → Deploy from GitHub
3. 选择你的仓库
4. 自动部署
```

**3. 添加数据库**
```
1. 点击 New → Database → PostgreSQL
2. 自动创建数据库
3. 获取连接字符串
```

**4. 配置环境变量**
```
DATABASE_URL=postgresql://...
PORT=3000
```

---

### 方案4：GitHub + Render（完全免费）

#### **特点：**
- ✅ 完全免费
- ✅ 支持数据库
- ✅ 自动部署
- ✅ 提供 HTTPS 域名

#### **步骤：**
```
1. 访问 https://render.com/
2. 连接 GitHub 仓库
3. 选择 Web Service
4. 自动部署
5. 获取域名：https://你的项目名.onrender.com
```

---

## 📱 小程序配置

### 修改 API 地址

创建 `community/utils/config.js`：
```javascript
// 开发环境
const DEV_API_URL = 'http://localhost:3000'

// 生产环境（使用 Vercel）
const PROD_API_URL = 'https://你的项目名.vercel.app'

// 或使用 Netlify
// const PROD_API_URL = 'https://你的项目名.netlify.app'

// 或使用 Railway
// const PROD_API_URL = 'https://你的项目名.up.railway.app'

// 或使用 Render
// const PROD_API_URL = 'https://你的项目名.onrender.com'

export const API_URL = process.env.NODE_ENV === 'development' 
  ? DEV_API_URL 
  : PROD_API_URL

export default {
  API_URL
}
```

---

## 🎯 完整工作流程

### 1. 开发阶段
```bash
# 本地开发
cd d:\simple_try\sjtucommunity
npm run dev

# 测试功能
# 使用 localhost:3000
```

### 2. 提交代码
```bash
git add .
git commit -m "添加新功能"
git push origin main
```

### 3. 自动部署
```
GitHub → Vercel/Netlify/Railway
自动检测代码变化
自动构建和部署
```

### 4. 获取域名
```
部署成功后获得 HTTPS 域名
例如：https://sjtucommunity.vercel.app
```

### 5. 配置微信小程序
```
微信公众平台 → 开发设置 → 服务器域名
添加：https://sjtucommunity.vercel.app
```

### 6. 提交审核
```
微信开发者工具 → 上传 → 提交审核
```

---

## 💰 费用对比

| 平台 | 免费额度 | 数据库 | 自定义域名 | 推荐度 |
|------|---------|--------|-----------|--------|
| Vercel | 无限制 | ❌ | ✅ | ⭐⭐⭐⭐⭐ |
| Netlify | 100GB/月 | ❌ | ✅ | ⭐⭐⭐⭐ |
| Railway | 500小时/月 | ✅ | ✅ | ⭐⭐⭐⭐⭐ |
| Render | 无限制 | ✅ | ✅ | ⭐⭐⭐⭐ |

---

## 🎓 学习资源

### Vercel 教程
```
https://vercel.com/docs
```

### Netlify 教程
```
https://docs.netlify.com/
```

### Railway 教程
```
https://docs.railway.app/
```

---

## 💡 推荐方案

### 对于你的项目：

**阶段1：快速开始（现在）**
```
使用 Vercel
- 最简单
- 部署最快
- 适合纯API项目
```

**阶段2：需要数据库（后期）**
```
使用 Railway 或 Render
- 免费数据库
- 功能完整
- 适合生产环境
```

---

## 🚀 快速开始

### 5分钟部署到 Vercel

```bash
# 1. 安装 Vercel CLI
npm install -g vercel

# 2. 登录
vercel login

# 3. 进入项目目录
cd d:\simple_try\sjtucommunity

# 4. 部署
vercel

# 5. 按提示操作
# - 选择项目名称
# - 确认配置
# - 等待部署完成

# 6. 获取域名
# 部署成功后会显示：https://你的项目名.vercel.app

# 7. 在微信公众平台配置这个域名
```

---

## ✅ 总结

**GitHub 的作用：**
- ✅ 代码托管
- ✅ 版本控制
- ✅ 触发自动部署

**实际运行后端的平台：**
- ✅ Vercel（推荐）
- ✅ Netlify
- ✅ Railway（有数据库）
- ✅ Render

**流程：**
```
代码写在本地 
  ↓
推送到 GitHub
  ↓
Vercel 自动部署
  ↓
获得 HTTPS 域名
  ↓
配置到微信小程序
  ↓
上线成功！
```

需要我帮你配置 Vercel 部署吗？我可以创建完整的配置文件！🚀
