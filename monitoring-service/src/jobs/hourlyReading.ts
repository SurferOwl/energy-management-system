import cron from "node-cron";
import axios from "axios";
import dotenv from "dotenv";
import { Measurement } from "../models/measurement.js";
dotenv.config();

const MEAS_API       = process.env.MEAS_API!;
const TOTALS_API     = process.env.TOTALS_API!;
const SAMPLE_MINUTES = 10;
const CRON_EXPR      =  "*/10 * * * * *";

const http = axios.create({ withCredentials: true });

const startOfHourUTC = (d: Date) => {
  const x = new Date(d);
  x.setUTCMinutes(0, 0, 0);
  return x;
};

async function runOnce() {
  const endUTC = new Date();
  const hourStartISO = startOfHourUTC(endUTC);

  const { data: measurements } = await http.get<Measurement[]>(`${MEAS_API}/getAllBetween`, {
    params: { from: hourStartISO, to: endUTC },
  });

  if (measurements.length === 0) {
    console.log("no measurements in window");
    return;
  }

  const deltaHours = SAMPLE_MINUTES / 60;

  const totals = new Map<number, number>();

  for (const r of measurements) {
    const wh = r.measurementW * deltaHours;
    totals.set(r.deviceId, (totals.get(r.deviceId) || 0) + wh);
  }

  for (const [deviceId, totalWh] of totals) {
    await http.post(`${TOTALS_API}/upsert`, {
      deviceId,
      hourStart: hourStartISO,
      totalW: totalWh,
    });
    console.log(`device=${deviceId} hour=${hourStartISO}`);
  }

  console.log(`upserted ${totals.size} device(s) for ${hourStartISO}`);
}

cron.schedule(CRON_EXPR, async () => {
  try {
    await runOnce();
  } catch (err: any) {
    console.error("cron failed:", err);
  }
});
