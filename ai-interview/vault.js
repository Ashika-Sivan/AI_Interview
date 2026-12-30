async function loadSecret(){
    const res=await fetch(`${process.env.VAULT_ADDR}/v1/secret/data/ai`,{
        headers:{"x-Vault-Token":process.env.VAULT_TOKEN},
    })
    if(!res.ok){
        throw new Error("Vault said" + res.status);

    }

    const body=await res.json();
    process.env.SERVICE_SECRET=body.data.data.SERVICE_SECRET
    console.log("Secret loaded from vault")
}
module.exports=loadSecret