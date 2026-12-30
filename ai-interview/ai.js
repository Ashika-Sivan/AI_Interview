require("dotenv").config()
const express=require('express')
const jwt=require("jsonwebtoken");
const app=express()
const client=require("prom-client")
const loadSecret = require("./vault");

function checkService(req,res,next){
    const token=req.headers.authorization?.split(" ")[1]
    try {
        jwt.verify(token,process.env.SERVICE_SECRET,{
            algorithms:["HS256"],
            issuer:"interview-service",
            audience:"ai-service"
        })
        next()
    } catch (error) {
        console.log(error.message)
        res.status(401).json({error:"Not allowed"})
        
    }
}

const requests=new client.Counter({
    name:"question_request_total",
    help:"Requests to /question",
    labelNames:["status"]
})

app.use("/question",(req,res,next)=>{
    res.on("finish",()=>requests.inc({status:res.statusCode}))
    next()
})

app.get("/metrics",async (req,res)=>{
    res.set("Content-Type",client.register.contentType)
    res.end(await client.register.metrics())
})
//response duration for getting the questions
const duration = new client.Histogram({
    name: "question_duration_seconds",
    help: "Time taken by /question"
})


app.use('/question',(req,res,next)=>{
    const stop=duration.startTimer()//start stop watch
    res.on("finish",()=>stop())//stop it after the reply
    next()
})

app.get('/question',checkService,(req,res)=>{
    res.json({question:"what is event loop ?"})
})

// app.listen(4000,()=>{
//     console.log(`http://localhost:${4000}`)
// })

loadSecret()
.then(()=>app.listen(4000,()=>console.log("service started")))
.catch((err)=>{
    console.log(err.message)
    process.exit(1)
})