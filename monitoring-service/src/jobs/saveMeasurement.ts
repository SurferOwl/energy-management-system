import amqp from "amqplib";
import axios from "axios";
import dotenv from "dotenv";
import { DeviceMeasurement } from "../models/deviceId.js";
import { chM } from "../config/connectToBroker.js";

dotenv.config();

const AMQP_URL = process.env.AMQP_URL!;
const MEAS_API = process.env.MEAS_API!;
const INGEST_QUEUE = process.env.INGEST_QUEUE!;

export async function startConsumer() {

  try {

    const conn = await amqp.connect(AMQP_URL);

    const ch = await conn.createChannel();

    /*await ch.assertExchange("data.exchange", "topic", { durable: true });

    await ch.assertQueue("monitoring.data.q", { durable: true });

    await ch.bindQueue("monitoring.data.q", "data.exchange", "device.measurement");*/

    await ch.assertQueue(INGEST_QUEUE, { durable: true });

    ch.consume(INGEST_QUEUE, async (msg) => {
      if (!msg) return;

      try {
        const payload = JSON.parse(msg.content.toString());

        console.log(`---------Received measurement for device ${payload.deviceId}: ${payload.currentConsumption}W at ${payload.timestamp}----------`);
        console.log(`---------I am ingest queue: ${INGEST_QUEUE}---------`)

        const targetUrl = `${MEAS_API}/create`;

        await axios.post(targetUrl, {
          deviceId: payload.deviceId,
          measurementW: payload.currentConsumption,
          timestamp: payload.timestamp,
        });

        const deviceMeas = await DeviceMeasurement.findByPk(payload.deviceId);

        const device = {
          deviceId: payload.deviceId,
          measurementW: payload.currentConsumption,
          timestamp: payload.timestamp,
          maxConsumption: deviceMeas!.maxConsumption,
        };

        if (deviceMeas!.maxConsumption < payload.currentConsumption){
          await chM.publish("monitor.events", "consumption.high", Buffer.from(JSON.stringify(device)));
          console.log(`High consumption event published for device ${payload.deviceId}`);
        }

        ch.ack(msg);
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
