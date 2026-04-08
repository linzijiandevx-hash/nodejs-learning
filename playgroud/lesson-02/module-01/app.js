/*
练习 1：模块拆分计算器（入口文件）
要求：
1. 引入 math.js
2. 计算 20+8、20-8
3. 输出格式：add: 28, sub: 12
*/

const math = require("./math")

console.log(math.add(20,8))
console.log(math.sub(20,8)) 
