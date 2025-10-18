# 上传到 GitHub 步骤

## 📋 前提条件

1. ✅ 已安装 Git
2. ✅ 已注册 GitHub 账号
3. ✅ 已配置 Git 用户信息

如果还没有配置 Git，先运行：
```bash
git config --global user.name "你的用户名"
git config --global user.email "你的邮箱"
```

---

## 🚀 方法1：使用命令行（推荐）

### 步骤1：在 GitHub 创建仓库

1. 访问 https://github.com/
2. 点击右上角 "+" → "New repository"
3. 填写信息：
   - Repository name: `sjtucommunity`
   - Description: `校园社区小程序 - 基于uni-app开发`
   - 选择 Public（公开）或 Private（私有）
   - ❌ 不要勾选 "Initialize this repository with a README"
4. 点击 "Create repository"
5. 复制仓库地址：`https://github.com/你的用户名/sjtucommunity.git`

### 步骤2：在本地初始化 Git

打开命令行（PowerShell 或 CMD），进入项目目录：

```bash
# 进入项目目录
cd d:\simple_try\sjtucommunity

# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 提交
git commit -m "初始提交：校园社区小程序"

# 添加远程仓库（替换成你的仓库地址）
git remote add origin https://github.com/你的用户名/sjtucommunity.git

# 推送到 GitHub
git push -u origin main
```

如果推送失败，可能需要先创建 main 分支：
```bash
git branch -M main
git push -u origin main
```

### 步骤3：验证上传

访问你的 GitHub 仓库页面，应该能看到所有文件已上传。

---

## 🚀 方法2：使用 GitHub Desktop（图形界面）

### 步骤1：下载安装

1. 访问 https://desktop.github.com/
2. 下载并安装 GitHub Desktop
3. 登录你的 GitHub 账号

### 步骤2：添加项目

1. 打开 GitHub Desktop
2. File → Add Local Repository
3. 选择 `d:\simple_try\sjtucommunity`
4. 如果提示"This directory does not appear to be a Git repository"
   - 点击 "create a repository"
   - 填写信息后点击 "Create Repository"

### 步骤3：发布到 GitHub

1. 点击 "Publish repository"
2. 填写信息：
   - Name: `sjtucommunity`
   - Description: `校园社区小程序`
   - 选择 Public 或 Private
3. 点击 "Publish Repository"

---

## 🚀 方法3：使用 VS Code（如果你用 VS Code）

### 步骤1：打开项目

1. 打开 VS Code
2. File → Open Folder → 选择 `d:\simple_try\sjtucommunity`

### 步骤2：初始化 Git

1. 点击左侧 "Source Control" 图标
2. 点击 "Initialize Repository"
3. 输入提交信息："初始提交"
4. 点击 ✓ 提交

### 步骤3：推送到 GitHub

1. 点击 "Publish to GitHub"
2. 选择 Public 或 Private
3. 选择要上传的文件
4. 点击 "Publish"

---

## 📝 完整命令（复制粘贴版）

```bash
# 1. 进入项目目录
cd d:\simple_try\sjtucommunity

# 2. 初始化 Git
git init

# 3. 添加所有文件
git add .

# 4. 提交
git commit -m "初始提交：校园社区小程序

功能特性：
- 首页动态发布与浏览
- 闲置物品交易
- 求物功能
- 活动组局
- 消息通知
- 个人中心
- 点赞、评论、收藏
- 话题标签系统"

# 5. 添加远程仓库（⚠️ 替换成你的仓库地址）
git remote add origin https://github.com/你的用户名/sjtucommunity.git

# 6. 创建 main 分支
git branch -M main

# 7. 推送到 GitHub
git push -u origin main
```

---

## ⚠️ 常见问题

### Q1: 推送时要求输入用户名密码？

**A:** GitHub 已不支持密码登录，需要使用 Personal Access Token：

1. 访问 https://github.com/settings/tokens
2. Generate new token (classic)
3. 勾选 `repo` 权限
4. 生成 token 并复制
5. 推送时使用 token 作为密码

或者使用 SSH：
```bash
# 生成 SSH 密钥
ssh-keygen -t rsa -b 4096 -C "你的邮箱"

# 添加到 GitHub
# 复制 ~/.ssh/id_rsa.pub 的内容
# 在 GitHub Settings → SSH keys 中添加

# 使用 SSH 地址
git remote set-url origin git@github.com:你的用户名/sjtucommunity.git
```

### Q2: 提示 "fatal: remote origin already exists"？

**A:** 删除现有的 origin 后重新添加：
```bash
git remote remove origin
git remote add origin https://github.com/你的用户名/sjtucommunity.git
```

### Q3: 推送失败，提示 "rejected"？

**A:** 远程仓库有内容，需要先拉取：
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

### Q4: 文件太大无法上传？

**A:** 检查 `.gitignore` 是否正确配置，确保不上传：
- node_modules/
- unpackage/
- .hbuilderx/

---

## 🎯 上传后的操作

### 1. 查看仓库
```
https://github.com/你的用户名/sjtucommunity
```

### 2. 编辑 README
在 GitHub 上编辑 README.md，添加：
- 项目截图
- 在线演示链接
- 详细使用说明

### 3. 添加 Topics（标签）
在仓库页面点击 "Add topics"，添加：
- `uniapp`
- `wechat-miniprogram`
- `vue3`
- `campus`
- `community`

### 4. 设置仓库描述
在仓库页面点击 "About" 旁边的齿轮图标，添加描述。

---

## 📊 后续更新

每次修改代码后，使用以下命令更新：

```bash
# 1. 查看修改
git status

# 2. 添加修改的文件
git add .

# 3. 提交
git commit -m "描述你的修改"

# 4. 推送
git push
```

---

## 🎉 完成！

上传成功后，你的项目就可以：
- ✅ 在线查看代码
- ✅ 分享给其他人
- ✅ 版本控制
- ✅ 团队协作
- ✅ 展示在简历中

---

## 📞 需要帮助？

如果遇到问题，可以：
1. 查看 Git 官方文档：https://git-scm.com/doc
2. 查看 GitHub 帮助：https://docs.github.com/
3. 搜索错误信息

祝你上传顺利！🚀
