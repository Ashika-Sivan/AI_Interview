const express=require("express")
const grpc=require("@grpc/grpc-js")
const protoLoader=require("@grpc/proto-loader")

const def=protoLoader.loadSync("question.proto")
const proto=grpc.loadPackageDefinition(def)
const client=new proto.AIService("localhost:500051",grpc.credentials.createInsecure())


const app=express()
app.get("/start",(req,res)=>{
    const deadline=Date.now()+3000;
    client.GetQuestion({},{deadline},(err,data)=>{
        if(err){
            console.log(err.message)
            return res.status(503).json({error:"AI service is not available"})
        }
        res.json({message:"interview started,.",...data})
    })


})
app.listen(3000, () => console.log(`http://localhost:${3000}`));