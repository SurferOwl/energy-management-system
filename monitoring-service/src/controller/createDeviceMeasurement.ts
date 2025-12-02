import { NextFunction, Request, Response } from "express";
import { BadRequestError } from "../utils/errors/400error.js";
import { DeviceMeasurement } from "../models/deviceId.js";

export async function createDeviceMeasurement(req: Request, res: Response, next: NextFunction) {
  try {
    const { id, maxConsumption } = req.body;
    console.log("Creating device measurement for ID:", id);

    if (!id) {
      throw new BadRequestError("Please provide the id.");
    }

    const d = await DeviceMeasurement.create({
      id: id,
      maxConsumption: maxConsumption
    });

    console.log("Device measurement created:", d);

    return res.status(201).json(d);
  } catch (error) {
    next(error);
  }
}
