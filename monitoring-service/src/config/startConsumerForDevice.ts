import amqp from "amqplib";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const AMQP_URL = process.env.AMQP_URL!;
const MEAS_API = process.env.MEAS_API!;
const TOTALS_API = process.env.TOTALS_API!;

export async function startConsumerForDevice() {

  try {

    const conn = await amqp.connect(AMQP_URL);

    const ch = await conn.createChannel();

    await ch.assertExchange("device.events", "topic", { durable: true });

    await ch.assertQueue("device.monitor.q", { durable: true });

    await ch.bindQueue("device.monitor.q", "device.events", "device.deleted");
    await ch.bindQueue("device.monitor.q", "device.events", "device.created");

    ch.consume("device.monitor.q", async (msg) => {
      if (!msg) return;

      try {
        const payload = JSON.parse(msg.content.toString());
        const key = msg.fields.routingKey;

        if (key === "device.deleted") {
          await axios.delete(`http://localhost:4000/api/deleteDeviceMeasurement/${payload.id}`);
        } else if (key === "device.created") {
          await axios.post(`http://localhost:4000/api/createDeviceMeasurement`, payload);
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
