import { NextFunction, Request, Response } from "express";
import { HourlyTotal } from "../../models/hourlyTotal.js";
import { NotFoundError } from "../../utils/errors/404error.js";

export async function getById(req: Request, res: Response, next: NextFunction) {
  const { id } = req.params;

  try {
    const hourly = await HourlyTotal.findByPk(id);

    if (!hourly) {
      throw new NotFoundError("The hourly can't be found.");
    }

    return res.status(200).json(hourly);
  } catch (error) {
    next(error);
  }
}
