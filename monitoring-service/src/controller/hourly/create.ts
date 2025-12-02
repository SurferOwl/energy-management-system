import { NextFunction, Request, Response } from "express";
import { HourlyTotal } from "../../models/hourlyTotal.js";
import { BadRequestError } from "../../utils/errors/400error.js";

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const { deviceId, hourStart, totalW } = req.body;

    if (! deviceId || !hourStart || !totalW) {
      throw new BadRequestError("Please provide deviceId, hourStart, totalW.");
    }

    const did = Number(deviceId);
    const tW = Number(totalW);

    const h = new Date(String(hourStart));
    h.setUTCMinutes(0, 0, 0);

    const newHourlyTotal = await HourlyTotal.create({
      deviceId: did,
      hourStart: h,
      totalW: tW,
    });

    return res.status(201).json(newHourlyTotal);
  } catch (error) {
    next(error);
  }
}
