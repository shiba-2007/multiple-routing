// const express=require("express")

// const app=express()

// app.get("/",(req,res)=>{
//     res.send("hello welcome")
// })
// app.listen(3000,()=>{
//     console.log("server running")
// })

const express=require("express")

const app=express()

app.get("/",(req,res)=>{
    res.send("hello ewlcom")
})

app.get("/home",(req,res)=>{
    res.send("this is home page")
})

app.get("/about",(req,res)=>{
    res.send("this is about page")
})

app.listen(3000,()=>{
    console.log("server running")
})