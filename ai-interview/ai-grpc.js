const grpc=require("@grpc/grpc.js")
const protoLoader=require("@grpc/proto-loader")

const def=protoLoader.loadSync("question.proto")
const proto=grpc.loadPackageDefinition(def)
console.log(proto)

const server=new grpc.Server();
server.addService(proto.AIService.service,{
    GetQuestion:(call,callback)=>{
        callback(null,{question:'what is the eventloop?'})
    }

})

server.bindAsync("localhost:50051",grpc.ServerCredentials.createInsecure(),(err)=>{
    if(err)return console.log(err.message)
        console.log("AI gRPC service on 50051")
})