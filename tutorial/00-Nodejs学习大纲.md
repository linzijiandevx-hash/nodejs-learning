# Node.js 学习大纲（12 节课程）

## 课程目标

你已有 JavaScript 基础，本课程将帮助你系统掌握 Node.js，从运行时原理到后端工程落地，最终独立完成可部署项目。

## 课程总览

### 第 1 节：Node.js 与运行时基础
- Node.js 是什么、适用场景
- 浏览器 JS 与 Node.js 的差异
- 事件循环、单线程与异步 I/O
- 环境安装与版本管理（nvm）
- 实操：第一个 CLI 脚本

### 第 2 节：模块系统与工程结构
- CommonJS 与 ES Modules
- package.json 与 npm scripts
- 依赖管理与 lock 文件
- 实操：拆分一个多模块工具

### 第 3 节：异步编程核心
- 回调、Promise、async/await
- 并发控制：all、allSettled、race
- 错误传播与统一处理
- 实操：并发调用 API 并汇总结果

### 第 4 节：内置模块与文件系统
- fs、path、os、process、events、crypto
- 文件读写、目录操作、环境变量
- Buffer 与二进制基础
- 实操：批量重命名 CLI 工具

### 第 5 节：HTTP 服务与原生 Node Web 开发
- 使用 http 模块创建服务
- 路由基础、请求响应对象
- 状态码、Header、JSON 响应
- 实操：原生 http 实现 mini REST API

### 第 6 节：Express 框架实战
- 路由、中间件、错误处理
- 参数校验与统一响应
- 日志与静态资源处理
- 实操：任务管理 API（CRUD）

### 第 7 节：数据库与 ORM/查询层
- SQL 与 NoSQL 选型
- MySQL/PostgreSQL + Prisma（推荐）
- MongoDB + Mongoose（扩展）
- 实操：API 接入数据库并支持分页

### 第 8 节：认证与权限
- Session/Cookie 与 JWT
- 登录注册、密码加密（bcrypt）
- 鉴权中间件与 RBAC
- 实操：用户系统 + 权限控制

### 第 9 节：工程化与质量保障
- ESLint + Prettier
- dotenv 配置管理
- 单元测试与接口测试
- 实操：为核心模块补齐测试

### 第 10 节：性能与稳定性
- 性能指标与压测基础
- Redis 缓存、限流、防抖
- PM2 与多进程基础
- 实操：API 增加缓存和限流

### 第 11 节：部署与运维基础
- Linux 常用命令与服务管理
- Nginx 反向代理
- Docker 部署与环境隔离
- CI/CD 基础

### 第 12 节：综合毕业项目
- 需求拆解、API 设计、数据库建模
- 全流程实现与联调
- 部署上线与项目复盘
- 输出可用于简历展示的项目成果

## 建议学习节奏

- 每周 2 节：1 节理论 + 1 节实操
- 每节固定产出：知识笔记 + 最小可运行代码 + 练习题
- 每 4 节进行一次复盘与重构

## 阶段里程碑

- 完成第 1-4 节：具备 Node.js 基础开发能力
- 完成第 5-8 节：具备后端 API 开发能力
- 完成第 9-12 节：具备工程化与项目交付能力
