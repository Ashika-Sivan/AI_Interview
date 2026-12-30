const express=require('express')
const amqp=require("amqplib")
const app=express()


async function start(){
   const connection = await amqp.connect(process.env.RABBIT_URL || "amqp://localhost");
    const channel=await connection.createChannel()
    await channel.assertQueue("reports",{durable:true});

    app.get("/finish",(req,res)=>{
        const job={candidate:"Asha",score:8};
        channel.sendToQueue("reports",Buffer.from(JSON.stringify(job)),{persistent:true});
        res.json({message:"Interview done.Report will come later"})
    })
     app.listen(3000, () => console.log(`http://localhost:${3000}`));
}

start().catch(console.log)