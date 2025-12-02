import { NextFunction, Request, Response } from "express";
import { HourlyTotal } from "../../models/hourlyTotal.js";
import { BadRequestError } from "../../utils/errors/400error.js";

export async function upsert(req: Request, res: Response, next: NextFunction) {
  try {
    const { deviceId, hourStart, totalW } = req.body;

    if (! deviceId || !hourStart || !totalW) {
      throw new BadRequestError("Please provide deviceId, hourStart, totalW.");
    }

    const payload = {
      deviceId: deviceId,
      hourStart: new Date(hourStart as Date),
      totalW: totalW,
    };

    payload.hourStart.setUTCMinutes(0, 0, 0);


    const [row, created] = await HourlyTotal.upsert(payload, {
      returning: true,
    });

    return res.status(created ? 201 : 200).json(payload);
  } catch (error) {
    next(error);
  }
}
