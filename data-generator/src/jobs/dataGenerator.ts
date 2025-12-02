import cron from "node-cron";
import amqp from "amqplib";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const AMQP_URL = process.env.AMQP_URL!;
const DEVICE_API = process.env.DEVICE_API!;

async function connectToBroker() {
  let lastErr: any;
  for (let i = 1; i <= 15; i++) {
    try {
      const conn = await amqp.connect(AMQP_URL);
      const ch = await conn.createChannel();
      await ch.assertExchange("data.exchange", "topic", { durable: true });
      return ch;
    } catch (err) {
      lastErr = err;
      console.warn(`[AMQP] attempt ${i}/15 failed: ${(err as any).code || err}`);
      await new Promise(r => setTimeout(r, 2000));
    }
  }
  throw lastErr;
}


async function fetchDevices(userId: any) {
  const res = await axios.get(DEVICE_API, {
    withCredentials: true
  });

  const devices = res.data.filter((d: any) => d.userId == userId);
  return devices;
}

function generateReading(device: any) {
  const now = new Date();
  const hour = now.getHours();

  let activityFactor = 0.4;

  if (hour >= 6 && hour < 10) activityFactor = 0.6;
  else if (hour >= 10 && hour < 18) activityFactor = 1.0;
  else if (hour >= 18 && hour < 22) activityFactor = 0.8;
  else activityFactor = 0.4;

  const current = Math.min(
    device.maxConsumption,
    device.maxConsumption * activityFactor * (0.8 + Math.random() * 0.4)
  );

  return {
    deviceId: device.id,
    currentConsumption: current,
    timestamp: now,
  };
}


async function sendReadings(ch: any, userId: any) {
  try {
    const devices = await fetchDevices(userId);
    for (const d of devices) {
      let reading = generateReading(d);
      /*reading = {
        deviceId: d.id,
        currentConsumption: 600,
        timestamp: new Date(),
      }*/
      const msg = Buffer.from(JSON.stringify(reading));
      ch.publish("data.exchange", "device.measurement", msg, { persistent: true });
    }
  } catch (err: any) {
    console.error("Generator error:", err.message);
  }
}

export async function startDataGenerator(userId: any) {
  const channel = await connectToBroker();

  cron.schedule("*/10 * * * * *", async () => {
    console.log("Running generator job:", new Date().toISOString());

    await sendReadings(channel, userId);
  });

  console.log("Device data generator started (runs every 5 minutes)");
}