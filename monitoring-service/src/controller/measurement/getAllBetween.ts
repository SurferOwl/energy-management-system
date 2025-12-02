import { NextFunction, Request, Response } from "express";
import { Measurement } from "../../models/measurement.js";
import { NotFoundError } from "../../utils/errors/404error.js";
import { Op } from "sequelize";

export async function getAllBetween(req: Request, res: Response, next: NextFunction) {
  try {
    const { from, to } = req.query;

    const whereClause: any = {};

    if (from && to) {
      whereClause.createdAt = {
        [Op.between]: [from, to],
      };
    } else if (from) {
      whereClause.createdAt = { [Op.gte]: from };
    } else if (to) {
      whereClause.createdAt = { [Op.lte]: to };
    }

    const measurements = await Measurement.findAll({
      where: whereClause,
      order: [["createdAt", "ASC"]],
    });

    if (!measurements || measurements.length === 0) {
      throw new NotFoundError("No measurements found for the given range.");
    }

    return res.status(200).json(measurements);
  } catch (error) {
    next(error);
  }
}
