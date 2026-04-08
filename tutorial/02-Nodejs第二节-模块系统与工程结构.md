# 第 2 节：模块系统与工程结构（内容 + 教材）

## 一、本节学习目标

完成本节后，你应该能够：

- 说清 CommonJS 与 ES Modules 的差异与使用场景
- 使用 `module.exports`/`require` 拆分并组织代码
- 理解 `package.json` 的核心字段与作用
- 配置并运行 `npm scripts`（如 `start`、`dev`）

## 二、本节内容

### 1）为什么要模块化

当项目变大时，所有逻辑写在一个文件会导致难维护。模块化可以让你：

- 按职责拆分代码
- 提升复用性
- 降低修改风险
- 更容易测试与协作

### 2）CommonJS（Node 默认经典模块系统）

在 Node.js 中常见写法：

```js
const math = require('./math')
const result = math.add(2, 3)
console.log(result)
```

导出方式：

```js
function add(a, b) {
  return a + b
}

function sub(a, b) {
  return a - b
}

module.exports = {
  add,
  sub
}
```

### 3）ES Modules（现代模块语法）

ESM 写法更统一，和前端语法一致：

```js
import { add } from './math.js'
console.log(add(2, 3))
```

导出方式：

```js
export function add(a, b) {
  return a + b
}
```

在 Node 中使用 ESM，一般需要：

- 文件使用 `.mjs`，或
- 在 `package.json` 配置 `"type": "module"`

### 4）`package.json` 核心字段

常见字段：

- `name`：项目名
- `version`：版本号
- `main`：入口文件
- `scripts`：命令脚本
- `dependencies`：生产依赖
- `devDependencies`：开发依赖

示例：

```json
{
  "name": "lesson-02-demo",
  "version": "1.0.0",
  "main": "app.js",
  "scripts": {
    "start": "node app.js"
  }
}
```

### 5）模块化执行流程图

```mermaid
flowchart TD
    A[运行 npm run start] --> B[执行 node app.js]
    B --> C[app.js 读取 require/import]
    C --> D[加载 math.js 模块]
    D --> E[导出 add/sub]
    E --> F[app.js 调用函数计算]
    F --> G[控制台输出结果]
```

### Tip：CommonJS 与 ESM 怎么选

> 学习阶段优先用 CommonJS，快速理解 Node 经典生态  
> 新项目若要与前端语法一致，可选 ESM  
> 团队项目先看现有代码风格，再统一模块规范

## 三、本节教材

### A. 必学知识清单（Checklist）

- 理解“模块 = 文件职责拆分”的核心目的
- 掌握 CommonJS 的导入导出写法
- 知道 ESM 的导入导出写法和启用条件
- 会读写 `package.json` 的核心字段
- 会使用 `npm run start` 启动项目

### B. 术语卡片

- CommonJS：Node 经典模块规范，使用 `require/module.exports`
- ESM：ECMAScript 标准模块规范，使用 `import/export`
- Entry（入口文件）：程序执行开始的文件
- Script：在 `package.json` 里定义的可执行命令

### C. 动手练习

#### 练习 1：模块拆分计算器

要求：

- 新建 `math.js`，导出 `add(a, b)` 和 `sub(a, b)`
- 新建 `app.js`，引入 `math.js`
- 输出 `add: 28, sub: 12`

目标示例：

```bash
node app.js
```

输出：

```text
add: 28, sub: 12
```

#### 练习 2：配置 npm start

要求：

- 使用 `npm init -y` 初始化项目
- 在 `package.json` 添加：
  - `"start": "node app.js"`
- 使用 `npm run start` 启动并得到与练习 1 相同输出

### D. 自测题

1. 为什么要进行模块化拆分？
2. CommonJS 与 ESM 的语法分别是什么？
3. `package.json` 中 `scripts` 的作用是什么？
4. 为什么有些 ESM 导入要写 `.js` 后缀？

## 四、本节作业

- 完成 `math.js` + `app.js` 的 CommonJS 版本
- 尝试改写为 ESM 版本并成功运行
- 在 `package.json` 中配置并运行 `start` 脚本

## 五、验收标准

- 能独立拆分模块并正确导出导入
- 能解释 CommonJS 与 ESM 的基本差异
- 能通过 `npm run start` 正常启动程序
- 能输出正确计算结果并保持代码结构清晰

## 六、下一节预告

下一节进入异步编程核心：你将系统掌握 Promise、async/await 与并发控制，写出更稳定的异步代码。
