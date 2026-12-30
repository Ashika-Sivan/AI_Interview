const amqp = require("amqplib");

async function start() {
const connection = await amqp.connect(process.env.RABBIT_URL || "amqp://localhost");
  const channel = await connection.createChannel();
  await channel.assertQueue("reports", { durable: true });

  channel.consume("reports", (msg) => {
    const job = JSON.parse(msg.content.toString());
    console.log("Creating report for", job.candidate);
    channel.ack(msg); // "done, remove it from the queue"
  });
}
start().catch(console.log);