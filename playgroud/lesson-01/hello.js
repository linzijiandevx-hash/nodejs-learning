/*
练习 1：自定义问候语
要求：
1. 支持两个参数：名字和城市
2. 未传参数时使用默认值
3. 输出格式：Hello, <name> from <city>!
示例：
node hello.js Tom Shanghai
*/
const name = process.argv[2] || "lzj";
const city = process.argv[3] || "shanghai";
console.log(`Hello,${name} from ${city}`);