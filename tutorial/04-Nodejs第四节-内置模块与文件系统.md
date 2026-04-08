# 第 4 节：内置模块与文件系统（内容 + 教材）

## 一、本节学习目标

完成本节后，你应该能够：

- 说清 `fs`、`path`、`os`、`process`、`events`、`crypto` 的核心职责
- 使用 `fs` 完成文件读写、目录遍历、批量改名等常见任务
- 使用 `path` 编写跨平台路径代码，避免硬编码分隔符
- 理解 `Buffer` 与编码，能处理基础二进制数据
- 正确读取环境变量并区分开发/生产配置
- 独立完成“批量重命名 CLI 工具”的最小可运行版本

## 二、本节内容

### 1）为什么要先学内置模块

Node.js 的内置模块是后端工程的基础积木。你不安装第三方库，也能完成文件处理、系统信息采集、事件通信和安全哈希。

> 提示：先把内置模块练扎实，再引入框架，会更容易理解框架底层行为。

### 2）`fs`：文件与目录操作核心

`fs`（File System）提供同步与异步两套 API。本课程优先使用 Promise 风格的 `fs/promises`，可读性更高。

#### 2.1 读取与写入文件

```js
const fs = require('node:fs/promises')
const path = require('node:path')

async function demoReadWrite() {
  const filePath = path.join(__dirname, 'demo.txt')
  await fs.writeFile(filePath, 'hello node', 'utf8')
  const content = await fs.readFile(filePath, 'utf8')
  console.log(content)
}

demoReadWrite()
```

#### 2.2 目录操作

- `fs.mkdir(dir, { recursive: true })`：递归创建目录
- `fs.readdir(dir, { withFileTypes: true })`：读取目录并区分文件/目录
- `fs.rename(oldPath, newPath)`：重命名文件或目录
- `fs.stat(filePath)`：获取文件元信息（大小、修改时间等）

> 提示：目录遍历时建议先判断 `dirent.isFile()`，再处理文件名，避免误改目录名。

### 3）`path`：跨平台路径处理

不同系统分隔符不同：Windows 常见 `\`，Linux/macOS 常见 `/`。`path` 可以统一处理。

```js
const path = require('node:path')

const fullPath = path.join('src', 'files', 'a.txt')
console.log(fullPath)
console.log(path.extname(fullPath))
console.log(path.basename(fullPath))
```

关键方法：

- `path.join(...parts)`：拼接路径
- `path.resolve(...parts)`：得到绝对路径
- `path.basename(filePath)`：文件名
- `path.extname(filePath)`：扩展名
- `path.dirname(filePath)`：父目录

### 4）`os` 与 `process`：系统与进程信息

#### 4.1 `os` 常见能力

- `os.platform()`：系统平台
- `os.cpus()`：CPU 信息
- `os.freemem()` / `os.totalmem()`：内存信息
- `os.homedir()`：用户主目录

#### 4.2 `process` 常见能力

- `process.cwd()`：当前工作目录
- `process.argv`：命令行参数
- `process.env`：环境变量
- `process.exit(code)`：退出进程

```js
console.log('cwd:', process.cwd())
console.log('argv:', process.argv.slice(2))
console.log('NODE_ENV:', process.env.NODE_ENV)
```

> 提示：环境变量读取不到时优先检查“启动命令所在目录”和“变量名大小写”。

### 5）`events`：事件驱动编程

`EventEmitter` 是 Node.js 事件模型基础，很多框架和库都构建在这个机制上。

```js
const { EventEmitter } = require('node:events')

const bus = new EventEmitter()

bus.on('renamed', (oldName, newName) => {
  console.log(`已重命名: ${oldName} -> ${newName}`)
})

bus.emit('renamed', 'a.txt', 'A.txt')
```

适用场景：

- 同一模块内的解耦通知
- 批处理过程中的日志事件上报
- 任务完成/失败状态广播

### 6）`crypto`：哈希与基础加密能力

本节先掌握“不可逆哈希”场景（如文件内容指纹、密码摘要理解）。

```js
const crypto = require('node:crypto')

function sha256(text) {
  return crypto.createHash('sha256').update(text).digest('hex')
}

console.log(sha256('nodejs'))
```

> 提示：哈希不是加密，哈希不可逆；登录密码场景应使用带盐与慢哈希方案（后续认证章节会讲）。

### 7）Buffer 与二进制基础

Node.js 读取文件底层是字节流，`Buffer` 用来表示二进制数据。

```js
const buf = Buffer.from('Node')
console.log(buf)
console.log(buf.toString('utf8'))
console.log(buf.length)
```

常见要点：

- 一个中文在 UTF-8 中通常占 3 个字节
- `string.length` 是字符数，`Buffer.byteLength(str)` 是字节数
- 文件上传、图片处理、网络传输都依赖 Buffer

### 8）实操：批量重命名 CLI 工具设计

目标：把某目录下 `.txt` 文件批量改名为 `yyyyMMdd-原文件名.txt`。

```mermaid
flowchart TD
    A[读取命令行参数: 目标目录] --> B{目录是否存在}
    B -- 否 --> C[输出错误并退出]
    B -- 是 --> D[读取目录项 readdir]
    D --> E[过滤出 .txt 文件]
    E --> F[遍历每个文件]
    F --> G[生成新文件名: 日期前缀 + 原名]
    G --> H[执行 fs.rename]
    H --> I[通过 EventEmitter 发出 renamed 事件]
    I --> J[输出统计: 成功数/失败数]
```

推荐拆分：

- `parseArgs()`：解析命令参数
- `getTxtFiles(dir)`：筛选目标文件
- `renameWithDatePrefix(dir, file)`：执行单文件改名
- `main()`：流程编排与异常处理

## 三、本节教材

### A. 必学知识清单（Checklist）

- 会用 `fs/promises` 完成读写文件与目录遍历
- 会用 `path.join` / `path.resolve` 处理路径
- 知道 `os` 与 `process` 的常见 API 与用途
- 能使用 `EventEmitter` 做简单事件通信
- 会用 `crypto.createHash` 计算摘要
- 能解释 `Buffer`、字符数、字节数差异
- 能独立实现“批量重命名 CLI”核心流程

### B. 术语卡片

- Built-in Module（内置模块）：Node.js 自带、无需安装的模块
- File Descriptor（文件描述符）：操作系统中的文件句柄抽象
- EventEmitter（事件发射器）：发布/订阅模式的实现
- Hash（哈希）：将输入映射为固定长度摘要
- Buffer：用于二进制数据操作的内存对象

### C. 动手练习

> 提示：本节练习文件位于 `playgroud/lesson-04` 目录下。

#### 练习 1：文件内容加工与路径处理

要求：

- 使用 `path.join` 构造 `data.txt` 与 `output.txt` 路径
- 读取 `data.txt`（utf8）
- 将内容转为大写并写入 `output.txt`
- 输出原始字符长度和字节长度

#### 练习 2：目录扫描与批量重命名

要求：

- 从命令行读取目录参数（默认当前目录）
- 仅处理 `.txt` 文件
- 将文件名改为 `yyyyMMdd-原文件名.txt`
- 使用 `EventEmitter` 输出每次改名日志
- 统计成功和失败数量并输出

#### 练习 3：Buffer 与哈希

要求：

- 创建包含中文与英文的字符串
- 分别输出字符长度与字节长度
- 使用 `crypto` 计算该字符串的 `sha256` 摘要

### D. 自测题

1. 为什么不建议手写路径分隔符，而要使用 `path.join`？
2. `string.length` 与 `Buffer.byteLength` 的差别是什么？
3. `fs.readFile` 回调风格与 `fs/promises.readFile` 的主要差异是什么？
4. 在批量重命名场景中，如何避免把目录误当作文件处理？

## 四、本节作业

- 完成 3 个练习，所有脚本可直接 `node 文件名` 运行
- 在练习 2 中增加“预览模式”（只打印将要改名的结果，不真正执行）
- 总结一段 120 字以内笔记：内置模块在工程中的分工

## 五、验收标准

- 能清晰说明六个核心内置模块的职责
- 能独立写出可运行的文件读写与目录遍历脚本
- 能正确处理路径与编码，避免跨平台问题
- CLI 工具具备基本容错和结果统计能力

## 六、下一节预告

下一节进入 HTTP 服务与原生 Node Web 开发：你将从零实现一个 mini REST API。
