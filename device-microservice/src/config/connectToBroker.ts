import dotenv from "dotenv";
import amqp from "amqplib";

dotenv.config();

const AMQP_URL = process.env.AMQP_URL!;

async function connectToBroker() {
  let lastErr: any;
  for (let i = 1; i <= 15; i++) {
    try {
      const conn = await amqp.connect(AMQP_URL);
      const ch = await conn.createChannel();
      await ch.assertExchange("device.events", "topic", { durable: true });
      console.log("producer started")
      return ch;
    } catch (err) {
      lastErr = err;
      console.warn(`[AMQP] attempt ${i}/15 failed: ${(err as any).code || err}`);
      await new Promise(r => setTimeout(r, 2000));
    }
  }
  throw lastErr;
}

export const chMonitor = await connectToBroker();