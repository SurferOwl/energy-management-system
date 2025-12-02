import amqp from "amqplib";
import axios from "axios";
import dotenv from "dotenv";
import { chMonitor } from "./connectToBroker.js";

dotenv.config();

const AMQP_URL = process.env.AMQP_URL!;
const DEVICE_URL = process.env.DEVICE_URL!;

export async function startConsumer() {

  try {

    const conn = await amqp.connect(AMQP_URL);

    const ch = await conn.createChannel();

    await ch.assertExchange("auth.events", "topic", { durable: true });

    await ch.assertQueue("auth.device.q", { durable: true });

    await ch.bindQueue("auth.device.q", "auth.events", "auth.deleted");
    await ch.bindQueue("auth.device.q", "auth.events", "auth.created");

    ch.consume("auth.device.q", async (msg) => {
      if (!msg) return;

      try {
        const payload = JSON.parse(msg.content.toString());
        const key = msg.fields.routingKey;

        if (key === "auth.deleted") {
          const { data: devices } = await axios.get(
            `${DEVICE_URL}/getAll`
          );

          const userDevices = (devices as any).filter((d: any) => d.userId === payload.id);

          if (Array.isArray(userDevices)) {
            for (const device of userDevices) {
              const msgBody = {
                id: device.id
              };

              chMonitor.publish(
                "device.events",
                "device.deleted",
                Buffer.from(JSON.stringify(msgBody)),
                { persistent: true }
              );

              console.log("Forwarded:", msgBody);
            }
          }
          await axios.delete(`${DEVICE_URL}/deleteUserDevice/${payload.id}`);
        } else if (key === "auth.created") {
          await axios.post(`${DEVICE_URL}/createUserDevice`, payload);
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
