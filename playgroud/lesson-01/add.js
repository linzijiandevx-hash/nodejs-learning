/*
练习 2：命令行计算器（加法）
要求：
1. 从命令行接收两个数字
2. 输出两个数字的和
3. 参数非法时输出提示信息
示例：
node add.js 10 20
*/

function add(a=1,b=1){
    return Number(a)+Number(b)
}

const [,,a,b] = process.argv
console.log(add(a,b))
