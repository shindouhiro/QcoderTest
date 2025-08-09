# 数据库 Seeds 使用说明

## 概述
这个目录包含了用于初始化数据库的seeds文件，用于创建示例产品数据。

## 文件结构
- `index.js` - 主入口文件，管理所有seeds的执行
- `productSeeds.js` - 产品数据seeds文件
- `README.md` - 本说明文档

## 使用方法

### 1. 确保数据库配置正确
确保 `server/models/database.js` 中的数据库连接配置正确：
- 数据库服务正在运行
- 连接参数（host, user, password, database）正确

### 2. 运行seeds
在 `server` 目录下执行：
```bash
node seeds/index.js
```

或者：
```bash
npm run seed
```

### 3. 预期结果
执行成功后，你将看到：
- 数据库表创建确认
- 8个示例产品被创建
- 每个产品的创建确认信息
- 最终的产品总数统计

## 示例产品数据
seeds包含以下示例产品：
- iPhone 15 Pro
- MacBook Air M2
- AirPods Pro
- iPad Air
- Apple Watch Series 9
- iMac 24"
- HomePod mini
- Magic Keyboard

## 注意事项
- 每次运行seeds会清空现有的products表数据
- 确保在运行seeds之前备份重要数据
- 如果遇到错误，检查数据库连接和权限设置

## 自定义数据
如需添加更多产品数据，请编辑 `productSeeds.js` 文件中的 `sampleProducts` 数组。
