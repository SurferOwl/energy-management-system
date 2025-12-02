import { NextFunction, Request, Response } from "express";
import { HourlyTotal } from "../../models/hourlyTotal.js";
import { NotFoundError } from "../../utils/errors/404error.js";
import { Op } from "sequelize";

export async function getAll(req: Request, res: Response, next: NextFunction) {
  try {
    const hourlys = await HourlyTotal.findAll();

    if (!hourlys || hourlys.length === 0) {
      throw new NotFoundError("No hourlyTotals found.");
    }

    return res.status(200).json(hourlys);
  } catch (error) {
    next(error);
  }
}
