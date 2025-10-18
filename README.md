# 校园社区小程序

一个基于 uni-app 开发的校园社区小程序，支持动态发布、闲置物品交易、活动组局等功能。

## 📱 功能特性

### 首页
- ✅ 动态发布与浏览
- ✅ 点赞、评论、收藏功能
- ✅ 话题标签系统
- ✅ 多图网格展示
- ✅ 圈子话题跳转

### 闲置物品
- ✅ 商品分类浏览
- ✅ 商品详情页
- ✅ 横向标签筛选
- ✅ 位置信息展示

### 求物
- ✅ 求物列表
- ✅ 分类筛选
- ✅ 求物状态标识

### 组局
- ✅ 活动列表
- ✅ 参与者展示
- ✅ 活动状态管理

### 消息
- ✅ 通知列表
- ✅ 消息分类

### 我的
- ✅ 个人信息展示
- ✅ 功能入口

### 发布功能
- ✅ 动态发布
- ✅ 图片上传（最多9张）
- ✅ 话题选择（最多3个）
- ✅ 位置选择
- ✅ 可见性设置

## 🛠️ 技术栈

- **框架**: uni-app
- **语言**: Vue 3 + JavaScript
- **样式**: SCSS
- **构建工具**: HBuilderX / Vite

## 📦 项目结构

```
sjtucommunity/
├── community/              # 小程序主目录
│   ├── pages/             # 页面目录
│   │   ├── index/         # 首页
│   │   ├── community/     # 闲置物品页
│   │   ├── want/          # 求物页
│   │   ├── group/         # 组局页
│   │   ├── chat/          # 消息页
│   │   ├── profile/       # 我的页
│   │   ├── publish/       # 发布页
│   │   ├── circle/        # 圈子详情页
│   │   └── goods/         # 商品详情页
│   ├── static/            # 静态资源
│   ├── utils/             # 工具函数
│   │   ├── avatarGenerator.js  # 头像生成器
│   │   └── errorHandler.js     # 错误处理
│   ├── App.vue            # 应用入口
│   ├── main.js            # 主入口文件
│   ├── manifest.json      # 应用配置
│   ├── pages.json         # 页面配置
│   └── uni.scss           # 全局样式
├── .gitignore             # Git忽略文件
└── README.md              # 项目说明
```

## 🚀 快速开始

### 1. 克隆项目
```bash
git clone https://github.com/你的用户名/sjtucommunity.git
cd sjtucommunity
```

### 2. 安装依赖
```bash
cd community
npm install
```

### 3. 运行项目

#### 使用 HBuilderX
1. 打开 HBuilderX
2. 文件 → 打开目录 → 选择 `community` 目录
3. 运行 → 运行到小程序模拟器 → 微信开发者工具

#### 使用命令行
```bash
npm run dev:mp-weixin
```

### 4. 在微信开发者工具中预览
1. 打开微信开发者工具
2. 导入项目
3. 选择 `community` 目录
4. 填写 AppID（测试可使用测试号）
5. 点击编译

## 📝 配置说明

### manifest.json
```json
{
  "appid": "你的小程序AppID",
  "name": "校园社区",
  "description": "校园社区小程序"
}
```

### pages.json
- 配置了所有页面路由
- 配置了 TabBar（首页、闲置物品、组局、消息、我的）
- 配置了全局样式

## 🎨 设计特点

- **现代化UI**: 圆角卡片、柔和阴影、渐变色
- **主题色系**: 
  - 首页：红色 `#FF6B6B`
  - 闲置：黄色 `#FFC107`
  - 组局：绿色 `#4CAF50`
  - 消息：蓝色 `#2196F3`
- **交互动画**: 点赞心跳、按钮反馈、页面切换
- **响应式设计**: 适配不同屏幕尺寸

## 🔧 核心功能实现

### 动态发布
- 使用 `uni.$emit` 和 `uni.$on` 实现页面间通信
- 新发布的动态实时添加到首页顶部

### 点赞收藏
- 本地状态管理
- 动画反馈
- 数量实时更新

### 图片展示
- 支持多图网格布局
- 使用彩色emoji代替真实图片
- 3列自适应布局

### 用户头像
- 动态生成彩色渐变背景
- 使用用户名首字作为头像

## 📱 页面截图

（可以在这里添加小程序截图）

## 🔐 隐私说明

本项目为演示项目，所有数据均为本地模拟数据，不涉及真实用户信息。

## 📄 开源协议

MIT License

## 👥 贡献

欢迎提交 Issue 和 Pull Request！

## 📞 联系方式

如有问题，欢迎通过以下方式联系：
- Issue: https://github.com/你的用户名/sjtucommunity/issues
- Email: your.email@example.com

## 🎯 TODO

- [ ] 接入真实后端API
- [ ] 添加用户登录功能
- [ ] 完善评论详情页
- [ ] 添加搜索功能
- [ ] 优化图片上传
- [ ] 添加消息推送
- [ ] 完善个人中心功能

## 📚 相关文档

- [uni-app 官方文档](https://uniapp.dcloud.net.cn/)
- [微信小程序文档](https://developers.weixin.qq.com/miniprogram/dev/)
- [Vue 3 文档](https://cn.vuejs.org/)

---

⭐ 如果这个项目对你有帮助，欢迎 Star！
