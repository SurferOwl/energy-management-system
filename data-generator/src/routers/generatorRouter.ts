import { Router } from "express";
import { requireUser } from "../config/userConfig.js";
import { startDataGenerator } from "../jobs/dataGenerator.js";

export const router = Router();

router.get("/simulate/:id", async (req, res) => {
  const userId = req.params.id;
  console.log(`Starting data generation for user ${userId}`);
  await startDataGenerator(userId);
  return res.status(202).json({ ok: true });
});