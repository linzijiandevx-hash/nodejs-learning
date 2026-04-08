/*
练习 1：模块拆分计算器（模块文件）
要求：
1. 导出 add(a, b) 与 sub(a, b)
2. 供 app.js 引入并调用
*/

function add(a,b){
    return a+b
}

function sub(a,b){
    return a-b
}

module.exports = {
    add,
    sub
}