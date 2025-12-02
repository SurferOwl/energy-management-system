import amqp from "amqplib";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const AMQP_URL = process.env.AMQP_URL!;
const USER_URL = process.env.USER_URL!;

export async function startConsumer() {

  try {

    const conn = await amqp.connect(AMQP_URL);

    const ch = await conn.createChannel();

    await ch.assertExchange("auth.events", "topic", { durable: true });

    await ch.assertQueue("auth.user.q", { durable: true });

    await ch.bindQueue("auth.user.q", "auth.events", "auth.deleted");
    await ch.bindQueue("auth.user.q", "auth.events", "auth.created");

    console.log("consumer connected :DDDD")

    ch.consume("auth.user.q", async (msg) => {
      if (!msg) return;

      try {
        const payload = JSON.parse(msg.content.toString());
        const key = msg.fields.routingKey;

        if (key === "auth.deleted") {
          await axios.delete(`${USER_URL}/delete/${payload.id}`);
        } else if (key === "auth.created") {
          await axios.post(`${USER_URL}/create`, payload);
        }

        ch.ack(msg);

        console.log("consumer received msg :DDDD")
      } catch (e: any) {
        console.error("Error while forwarding:", e.message);
        if (e.cause) console.error("Cause:", e.cause);
        ch.nack(msg, false, false);
      }
    });

  } catch (err: any) {
    console.error("Failed to start consumer:", err.message);
    console.error(err);
  }
}
