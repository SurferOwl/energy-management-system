import amqp from "amqplib";
import dotenv from "dotenv";

dotenv.config();

const AMQP_URL = process.env.AMQP_URL!;
const REPLICA_COUNT = 4;
const INGEST_PREFIX = "ingest-";
const LB_QUEUE = "load-balancer.queue";

export async function startLoadBalancer() {
  const conn = await amqp.connect(AMQP_URL);
  const ch = await conn.createChannel();

  await ch.assertExchange("data.exchange", "topic", { durable: true });

  await ch.assertQueue(LB_QUEUE, { durable: true });
  await ch.bindQueue(LB_QUEUE, "data.exchange", "device.measurement");

  for (let i = 1; i <= REPLICA_COUNT; i++) {
    await ch.assertQueue(`${INGEST_PREFIX}${i}`, { durable: true });
  }

  ch.prefetch(1);

  console.log("Load balancer started. Waiting for messages...");

  let counter = 0;

  ch.consume(
    LB_QUEUE,
    (msg) => {
      if (!msg) return;

      try {
        const payload = msg.content.toString();
        let reading: any;

        try {
          reading = JSON.parse(payload);
        } catch {
          reading = null;
        }

        const replicaIndex = (counter % REPLICA_COUNT) + 1;
        const targetQueue = `${INGEST_PREFIX}${replicaIndex}`;
        counter++;

        ch.sendToQueue(targetQueue, msg.content, { persistent: true });

        console.log(
          `Forwarded message to ${targetQueue}` +
            (reading?.deviceId ? ` (deviceId=${reading.deviceId})` : "")
        );

        ch.ack(msg);
      } catch (err) {
        console.error("Error in load balancer:", err);
        ch.nack(msg, false, false);
      }
    },
    { noAck: false }
  );
}