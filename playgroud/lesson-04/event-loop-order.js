/*
练习 2：目录扫描与批量重命名

要求：
1. 从命令行参数读取目标目录路径（未传则默认当前工作目录）
2. 使用 fs/promises 和 path 模块读取目录内容
3. 只处理 .txt 文件，目录与其他类型文件跳过
4. 将文件重命名为 yyyyMMdd-原文件名.txt
5. 使用 EventEmitter 在每次成功改名时输出日志
6. 最后输出成功数与失败数
7. 额外要求：支持 --dry-run，仅打印计划改名结果，不真正执行 rename
*/

async function rename_files(){
    
}

async function evert_manage(){
    const emitter = new EventEmitter()
}