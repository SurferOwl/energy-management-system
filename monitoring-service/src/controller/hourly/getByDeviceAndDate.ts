import { NextFunction, Request, Response } from "express";
import { HourlyTotal } from "../../models/hourlyTotal.js";
import { NotFoundError } from "../../utils/errors/404error.js";
import { BadRequestError } from "../../utils/errors/400error.js";
import { Op } from "sequelize";

export async function getByDeviceAndDate(req: Request, res: Response, next: NextFunction) {
  try {
    const { deviceId, date } = req.query;

    if (!deviceId || !date) {
      throw new BadRequestError("Missing required query params: deviceId and date.");
    }

    const startOfDay = new Date(String(date));
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(startOfDay);
    endOfDay.setHours(23, 59, 59, 999);

    const hourlys = await HourlyTotal.findAll({
      where: {
        deviceId: Number(deviceId),
        hourStart: {
          [Op.between]: [startOfDay, endOfDay],
        },
      },
      order: [["hourStart", "ASC"]],
    });

    if (!hourlys || hourlys.length === 0) {
      throw new NotFoundError("No hourly totals found for this device and date.");
    }

    return res.status(200).json(hourlys);
  } catch (error) {
    next(error);
  }
}
