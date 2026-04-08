# 第 3 节：异步编程核心（内容 + 教材）

## 一、本节学习目标

完成本节后，你应该能够：

- 理解回调、Promise、async/await 的关系
- 使用 `Promise.all` 与 `Promise.allSettled` 处理并发任务
- 正确编写 `try/catch` 异步错误处理
- 区分“任务失败即终止”和“收集全部任务状态”两种策略

## 二、本节内容

### 1）为什么要异步

Node.js 擅长处理 I/O 场景。读取文件、请求接口、查询数据库都需要等待，异步可以让程序在等待时继续处理其他任务。

### 2）从回调到 Promise

早期异步常用回调函数，但多层嵌套容易导致可读性下降。Promise 把异步结果抽象为三种状态：

- `pending`：进行中
- `fulfilled`：已成功
- `rejected`：已失败

### 3）Promise 常见用法

#### 3.1 创建 Promise

```js
function taskA() {
  return new Promise((resolve, reject) => {
    const ok = true
    setTimeout(() => {
      if (ok) {
        resolve('taskA success')
      } else {
        reject(new Error('taskA failed'))
      }
    }, 300)
  })
}
```

#### 3.2 `then` / `catch` / `finally`

```js
taskA()
  .then((value) => {
    console.log('成功:', value)
  })
  .catch((error) => {
    console.error('失败:', error.message)
  })
  .finally(() => {
    console.log('任务结束')
  })
```

#### 3.3 常用静态方法

- `Promise.resolve(value)`：快速返回成功 Promise
- `Promise.reject(error)`：快速返回失败 Promise
- `Promise.all([...])`：全部成功才成功
- `Promise.allSettled([...])`：拿到全部任务最终状态
- `Promise.race([...])`：谁先完成就返回谁
- `Promise.any([...])`：任一成功就返回，全部失败才失败

### 4）async/await

`async/await` 是 Promise 的语法糖，让异步代码像同步代码一样清晰：

```js
async function main() {
  const result = await someAsyncTask()
  console.log(result)
}
```

配合 `try/catch` 可以统一处理失败：

```js
async function main() {
  try {
    const result = await someAsyncTask()
    console.log(result)
  } catch (error) {
    console.error('任务执行失败', error.message)
  }
}
```

### 5）并发控制：`all` 与 `allSettled`

- `Promise.all`：任一任务失败，整体立即失败
- `Promise.allSettled`：不会中断，返回每个任务的成功/失败状态

### 6）异步并发流程图

```mermaid
flowchart TD
    A[创建 taskA/taskB/taskC] --> B[进入 main async 函数]
    B --> C[Promise.all 并发执行]
    C --> D{是否全部成功}
    D -- 是 --> E[输出结果数组]
    D -- 否 --> F[进入 catch 输出失败信息]
    B --> G[Promise.allSettled 并发执行]
    G --> H[输出每个任务状态 fulfilled/rejected]
```

### Tip：什么时候用 `all`，什么时候用 `allSettled`

> 任务必须全部成功才能继续时，用 `Promise.all`  
> 任务彼此独立，想拿到全部执行结果时，用 `Promise.allSettled`  
> 面试和实战里都建议同时掌握这两种并发策略

## 三、本节教材

### A. 必学知识清单（Checklist）

- 说清 Promise 三种状态
- 会使用 `then`、`catch`、`finally`
- 能区分 `resolve/reject/all/allSettled/race/any`
- 会用 async/await 改写 Promise 链式调用
- 会写 `try/catch` 异步错误处理
- 会在 `all` 与 `allSettled` 之间做选择
- 能输出并分析异步任务执行结果

### B. 术语卡片

- Callback（回调）：异步完成后触发的函数
- Promise：异步结果的对象抽象
- Concurrency（并发）：多个任务在同一时间段推进
- Settled：Promise 最终状态（成功或失败）

### C. 动手练习

#### 练习 1：并发执行三任务

要求：

- 创建 `taskA`、`taskB`、`taskC` 三个异步函数
- 使用 `Promise.all` 并发执行并输出结果数组
- 使用 `try/catch` 捕获失败并输出错误信息

#### 练习 2：输出完整任务状态

要求：

- 复用练习 1 的三个异步任务
- 使用 `Promise.allSettled` 收集每个任务状态
- 输出每个任务的 `status` 与 `value/reason`

### D. 自测题

1. `Promise.all` 和 `Promise.allSettled` 的核心区别是什么？
2. `await` 后面通常接收什么类型的值？
3. 为什么异步代码仍需要 `try/catch`？
4. 在什么场景下“一个失败就整体失败”是合理的？

## 四、本节作业

- 写出可运行的并发任务示例（all + allSettled）
- 人为制造一个任务失败，观察并记录两种并发策略差异
- 用 100 字总结你对“并发结果聚合”的理解

## 五、验收标准

- 能独立实现 3 个 Promise 异步任务
- 能正确使用 async/await 与 try/catch
- 能准确解释 all 与 allSettled 的不同
- 输出结果结构清晰，能读懂成功与失败状态

## 六、下一节预告

下一节进入内置模块与文件系统：你将学习 `fs`、`path`、`process` 等核心能力，并实现真实的文件处理脚本。
