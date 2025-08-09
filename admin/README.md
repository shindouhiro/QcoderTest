# Admin 前端管理系统

## 概述
这是一个基于Next.js和Ant Design的产品管理系统前端，用于管理产品数据。

## 功能特性
- 📋 产品列表展示
- ➕ 添加新产品
- ✏️ 编辑现有产品
- 🗑️ 删除产品
- 🔍 分页和搜索
- 📱 响应式设计

## 技术栈
- **框架**: Next.js 15
- **UI组件库**: Ant Design 5
- **样式**: Tailwind CSS
- **状态管理**: React Hooks
- **HTTP客户端**: Fetch API

## 项目结构
```
admin/
├── app/
│   ├── components/
│   │   └── ProductForm.js    # 产品表单组件
│   ├── services/
│   │   └── api.js           # API服务
│   ├── globals.css          # 全局样式
│   ├── layout.js            # 布局组件
│   └── page.js              # 主页面
├── package.json
└── README.md
```

## 安装和运行

### 1. 安装依赖
```bash
cd admin
npm install
```

### 2. 启动开发服务器
```bash
npm run dev
```

### 3. 访问应用
打开浏览器访问 `http://localhost:3000`

## 使用说明

### 查看产品列表
- 页面加载时会自动获取并显示所有产品
- 支持分页浏览
- 显示产品ID、名称、描述、图片、价格和创建时间

### 添加产品
1. 点击"添加产品"按钮
2. 填写产品信息（名称、描述、图片URL、价格）
3. 点击"创建"按钮提交

### 编辑产品
1. 在产品列表的操作列中点击"编辑"按钮
2. 修改产品信息
3. 点击"更新"按钮保存更改

### 删除产品
1. 在产品列表的操作列中点击"删除"按钮
2. 确认删除操作

## API接口
系统连接到 `http://localhost:3001/api/products` 的以下接口：

- `GET /products` - 获取所有产品
- `GET /products/:id` - 获取指定产品
- `POST /products` - 创建新产品
- `PUT /products/:id` - 更新产品
- `DELETE /products/:id` - 删除产品

## 注意事项
- 确保后端服务器正在运行
- 确保数据库连接正常
- 图片URL必须是有效的网络地址
- 价格必须是非负数

## 开发说明
- 使用 `'use client'` 指令确保组件在客户端渲染
- 所有API调用都包含错误处理
- 使用Ant Design的Message组件显示操作反馈
- 表单验证确保数据完整性
