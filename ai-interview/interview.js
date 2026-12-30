require("dotenv").config()
const express=require('express')
const app=express()
const jwt=require('jsonwebtoken')
const loadSecret = require("./vault");

app.get("/start",async(req,res)=>{
    try {
        //calling one service to another
        const token=jwt.sign({},process.env.SERVICE_SECRET,{
            issuer:"interview-service",
            audience:"ai-service",
            expiresIn:"1m"
        })
        const AI_URL = process.env.AI_URL || "http://localhost:4000";
        const response=await fetch(`${AI_URL}/question`,{
            headers: { Authorization: `Bearer ${token}` },
            signal:AbortSignal.timeout(3000)//wait only 3 sec
        })

        if(!response.ok) throw new Error('Ai service failed')

            const data=await response.json();
            res.json({message:"interview started",...data})
        
    } catch (error) {
        res.status(503).json({ error: "AI service is not available" });

        
    }
})

loadSecret()
  .then(() => app.listen(3000, () => console.log("service started")))
  .catch((err) => {
    console.log(err.message);
    process.exit(1);
  });