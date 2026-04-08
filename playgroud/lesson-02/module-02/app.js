/*
练习 1：模块拆分计算器（入口文件）
要求：
1. 引入 math.js
2. 计算 20+8、20-8
3. 输出格式：add: 28, sub: 12
*/
import {add,sub} from "./math.js"

console.log(add(20,8))
console.log(sub(20,8)) 
