// controllers/hourlyTotals/patch.ts
import { NextFunction, Request, Response } from "express";
import { Op } from "sequelize";
import { HourlyTotal } from "../../models/hourlyTotal.js";
import { BadRequestError } from "../../utils/errors/400error.js";
import { NotFoundError } from "../../utils/errors/404error.js";

export async function patch(req: Request, res: Response, next: NextFunction) {
  try {
    const { deviceId, hourStart } = req.query;
    const { totalW } = req.body;

    if (!deviceId || !hourStart) {
      throw new BadRequestError("Missing required params: deviceId, hourStart.");
    }
    if (!totalW) {
      throw new BadRequestError("Missing body field: totalW.");
    }

    const did = Number(deviceId);

    const h = new Date(String(hourStart));
    const start = new Date(h);
    start.setUTCMinutes(0, 0, 0);
    const end = new Date(start.getTime() + 60 * 60 * 1000);

    const hourly = await HourlyTotal.findOne({
      where: {
        deviceId: did,
        hourStart: { [Op.gte]: start, [Op.lt]: end },
      },
    });

    if (!hourly) {
      throw new NotFoundError("HourlyTotal not found for given deviceId/hourStart.");
    }

    hourly.totalW = Number(totalW);
    await hourly.save();

    console.log(`Updated HourlyTotal deviceId=${did}, hourStart=${start.toISOString()}`);
    return res.status(200).json(hourly);
  } catch (error) {
    next(error);
  }
}
