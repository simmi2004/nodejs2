// const express = require("express")
// require("dotenv").config()

// const app = express()
// const port = process.env.PORT  || 2000

// app.get("/",(req,res)=>{
//     res.send("hello coder roots")
// })

// app.listen(port,()=>{
//     console.log(`server is running at port number http:/localhost:${port}`)
// })


// const fs = require("fs")

// fs.readFile("index.txt","utf-8",(err,data)=>{
//     if(err) throw err
//     console.log(data)
// })

// fs.writeFile("abc.txt","hello coder roots",(err)=>{
//     if(err) throw err
//     console.log("content is write inside the file")
// })

// fs.appendFile("abc.txt","\nhello word",(err)=>{
//     if(err) throw err
//      console.log("data appended")
// })

// fs.unlink("abc.txt",(err)=>{
//     if(err) throw err
//     console.log("file is successfully deleted")
// })


// fs.mkdir("server",(err)=>{
//     if(err) throw err 
//     console.log("folder is created successfully")
// })

// const http = require('http')

// const server = http.createServer((req,res)=>{
//     res.end("hello coder roots")
// })

// server.listen(port,()=>{
//     console.log(`server is running at port number http://localhost:${port}`)
// })

const fs = require("fs")

// fs.readFile("index.txt","utf-8",(err,data)=>{
//     if(err) throw err 
//     console.log(data)
// })


// fs.writeFile("abc.txt","hello world",(err)=>{
//     if(err) throw err 
//     console.log("data is write inside the abc.txt file")
// })
// fs.appendFile("abc.txt","\nhello coder roots",(err)=>{
//     if(err) throw err 
//     console.log('data is appened successfully')
// })

// fs.unlink("abc.txt",(err)=>{
//     if(err) throw err 
//     console.log("file is deleted")
// })

// fs.mkdir("servers",(err)=>{
//     if(err) throw err 
//     console.log("server directory is created")
// })

// const http = require("http")
// const port = 3330


// const server = http.createServer((req,res)=>{
//     res.end("hello coder roots")
// })

// server.listen(port,()=>{
//     console.log("server is running at port number 3330")
// })

// const os = require("os")

// console.log(os.platform())
// console.log(os.freemem())
// console.log(os.totalmem())

// const readable = fs.createReadStream("index.txt","utf-8")

// readable.on('data',(chunk)=>{
//     console.log("data is getting successfully",chunk)
// })

// readable.on('end',()=>{
//     console.log("data is successfully streaming")
// })

// readable.on('error',(err)=>{
//     console.log("error",err)
// })

// const {Transform} = require("stream")

// const changeUpperCase = new Transform({
//     transform(chunk,encoding,callback){
//         const upperChunk = chunk.toString().toUpperCase()
//         callback(null,upperChunk)
//     }
// })


// const readable = fs.createReadStream("index.txt","utf-8")

// const writable = fs.createWriteStream("xyz.txt")

// readable.pipe(changeUpperCase).pipe(writable)

const express = require("express")
require("dotenv").config()
const db = require("./server/config/db")
const {createAdmin} = require("./server/config/seed")
const router = require("./server/route/route")


const app = express()

const port  = process.env.PORT

// app.get("/",(req,res)=>{
//     res.send("hello coder roots")
// })
app.use(express.json())
app.use(express.urlencoded({extended:true}))

db()
createAdmin()
app.use("/api",router)

app.listen(port,()=>{
    console.log(`server is running at port number http://localhost:${port}`)
})