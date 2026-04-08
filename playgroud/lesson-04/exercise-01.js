/*
需求：
1. 读取当前目录下 data.txt 文件内容（utf-8）
2. 将读取到的内容转换为大写后写入 output.txt
3. 输出原始字符长度与原始字节长度（使用 Buffer.byteLength）
4. 使用 path 模块拼接文件路径，不要手写路径分隔符
5. 额外要求：若 data.txt 不存在，捕获错误并输出友好提示
*/
const path = require("node:path")
const fs = require("node:fs/promises")
const buf = require("node:buffer")

async function capitalize_file_str(filePath){
    if(!await fs.access(filePath)){
        console.error("文件不存在")
        return
    }
    try{
        const data_buf = await fs.readFile(filePath,"utf-8")
        const data_str = data_buf.toString()
        // console.log("它的类型：", typeof data_buf)  
        // console.log("它是Buffer吗？", data_buf instanceof Buffer) // true ✅
        // console.log("原始Buffer：", data_buf)  //  <Buffer 6c 7a 6a 5f 77 6f 72 6b 32 33 33 33 40 31 36 33 2e 63 6f 6d>
        console.log(`文件buffer内容：${data_buf}`)
        const data_str_upper = data_str.toUpperCase()
        await fs.writeFile('output.txt', data_str_upper)
        console.log("原始字符长度：", data_str.length)
        console.log("原始字节长度：",Buffer.byteLength(data_str_upper))
    }
    catch(error){
        console.error("读取文件失败:", error)
        return
    }
}

const filePath = path.join(__dirname, "data.txt")
capitalize_file_str(filePath)
