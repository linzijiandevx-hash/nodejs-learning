/*
练习 1：并发执行三任务
要求：
1. 创建三个返回 Promise 的异步函数：taskA、taskB、taskC（可使用 setTimeout 模拟）
2. 使用 Promise.all 并发执行三项任务并收集结果
3. 使用 async/await 实现，并在控制台输出结果数组
4. 增加错误处理：任意任务失败时输出 "任务执行失败" 及错误信息
*/


async function taskA() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("taskA result")
        }, 3000)
    })
}
async function taskB() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("taskB result")
        }, 2000)
    })
}
async function taskC() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("taskC result")
        }, 1000)
    })
}
async function main() {
    try {
        const results = await Promise.all([taskA(), taskB(), taskC()])
        console.log(results)
    } catch (error) {
        console.error("任务执行失败:", error)
    }
}
main()
