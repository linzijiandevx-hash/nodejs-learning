# 第 1 节：Node.js 与运行时基础（内容 + 教材）

## 一、本节学习目标

完成本节后，你应该能够：

- 解释 Node.js 与浏览器 JavaScript 的核心区别
- 说明事件循环与异步 I/O 的基本工作方式
- 搭建可用的 Node.js 开发环境
- 独立运行一个 CLI 脚本并接收命令行参数

## 二、本节内容

### 1）Node.js 是什么

Node.js 是一个让 JavaScript 运行在服务器和命令行环境中的运行时。它基于 V8 引擎，适合高并发 I/O 场景，例如：

- API 服务
- BFF（前端聚合层）
- 实时通信（聊天、通知）
- 构建工具和自动化脚本

### 2）Node.js 与浏览器 JS 的区别

相同点：

- 语言本身都是 JavaScript
- 都支持异步编程、Promise、async/await

不同点：

- 全局对象不同：浏览器是 `window`，Node.js 常见是 `global`
- 运行环境 API 不同：浏览器有 DOM，Node.js 有 `fs`、`path` 等系统能力
- 主要应用场景不同：浏览器偏界面交互，Node.js 偏服务与工具

### 3）事件循环与异步 I/O（入门理解）

Node.js 的 JavaScript 执行线程本身是单线程，但底层 I/O 能力是异步的。你可以先用这个简化模型理解：

- 同步代码先执行
- 遇到异步任务（如定时器、文件读取）先交给系统
- 主线程继续执行后续代码
- 异步任务完成后，回调再进入事件循环队列等待执行

### 4）环境安装建议

- 推荐安装 nvm（Node 版本管理器）
- 安装一个 LTS 版本 Node.js
- 确认命令可用：
  - `node -v`
  - `npm -v`

### 5）第一个 CLI 脚本

创建 `hello.js`：

```js
const name = process.argv[2] || 'Node Learner'
console.log(`Hello, ${name}!`)
```

运行：

```bash
node hello.js
node hello.js Alice
```

你会看到默认输出和带参数输出两种结果。

### 6）参数读取流程图

```mermaid
flowchart TD
    A[执行命令: node hello.js Tom Shanghai] --> B[Node 启动进程]
    B --> C[构建 process.argv 数组]
    C --> D[argv[0]: node 可执行文件路径]
    C --> E[argv[1]: 脚本路径 hello.js]
    C --> F[argv[2]: Tom]
    C --> G[argv[3]: Shanghai]
    F --> H[业务代码读取 name 与 city]
    G --> H
    H --> I[输出 Hello, Tom from Shanghai]
```

### Tip：为什么 `process.argv[2]` 从 2 开始

> `process.argv[0]` 是 Node 可执行文件路径  
> `process.argv[1]` 是当前脚本文件路径  
> `process.argv[2]` 才是你传入的第一个业务参数

示例命令：

```bash
node hello.js Tom Shanghai
```

对应关系：

> `process.argv[2]` 是 `Tom`  
> `process.argv[3]` 是 `Shanghai`

## 三、本节教材

### A. 必学知识清单（Checklist）

- Node.js 的定位与典型用途
- 浏览器环境与 Node 环境差异
- 事件循环基本流程
- 命令行运行 JS 脚本
- 使用 `process.argv` 读取参数

### B. 术语卡片

- Runtime（运行时）：代码运行的宿主环境
- Event Loop（事件循环）：处理异步回调的机制
- I/O：输入输出操作，如读文件、网络请求
- LTS：长期支持版本，适合学习和生产

### C. 动手练习

#### 练习 1：自定义问候语

要求：

- 支持两个参数：名字和城市
- 未传时给默认值

目标示例：

```bash
node hello.js Tom Shanghai
```

输出：

```text
Hello, Tom from Shanghai!
```

#### 练习 2：命令行计算器（加法）

要求：

- 从命令行接收两个数字并输出和
- 参数非法时输出提示

建议命令：

```bash
node add.js 10 20
```

### D. 自测题

1. Node.js 和浏览器 JavaScript 的最大区别是什么？
2. 为什么说 Node.js 适合 I/O 密集型任务？
3. `process.argv` 的作用是什么？
4. 事件循环里，异步任务何时执行？

## 四、本节作业

- 完成 `hello.js`（默认值 + 双参数）
- 完成 `add.js`（加法 + 参数校验）
- 在一个文本文件中写下你对“单线程 + 高并发”的理解（100 字以上）

## 五、验收标准

- 能在本机用命令行正确执行 Node 脚本
- 能解释同步和异步执行顺序
- 能独立完成两个 CLI 小练习
- 能描述 Node.js 在实际项目中的两个应用场景

## 六、下一节预告

下一节进入模块系统与工程结构：你将学会拆分代码、组织项目，并理解 `package.json` 在工程中的核心作用。
