/*
练习 2：输出完整任务状态
要求：
1. 复用练习 1 的三个异步任务：taskA、taskB、taskC
2. 使用 Promise.allSettled 并发执行三项任务
3. 输出每个任务的 status 与 value/reason
4. 至少模拟一个任务失败，观察 rejected 结果结构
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
            reject("taskC error")
        }, 1000)
    })
}

async function main() {
    const result = await Promise.allSettled([taskA(), taskB(), taskC()])
    console.log(result)
}

main()