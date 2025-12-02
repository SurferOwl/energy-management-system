import amqp from "amqplib";
import axios from "axios";
import dotenv from "dotenv";
import { getIO } from "./realtime/socket.js";

dotenv.config();

const AMQP_URL = process.env.AMQP_URL!;
const USER_URL = process.env.USER_URL!;

export async function startConsumer() {

  try {

    const conn = await amqp.connect(AMQP_URL);

    const ch = await conn.createChannel();

    await ch.assertExchange("monitor.events", "topic", { durable: true });

    await ch.assertQueue("monitoring.consumption.q", { durable: true });

    await ch.bindQueue("monitoring.consumption.q", "monitor.events", "consumption.high");

    console.log("consumer connected :DDDD")

    ch.consume("monitoring.consumption.q", async (msg) => {
      if (!msg) return;

      try {

        const payload = JSON.parse(msg.content.toString());
        console.log("Consumption alert received from Rabbit:", payload);

        ch.ack(msg);

        const io = getIO();
        io.emit("alert:high-consumption", payload);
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
