import { NextFunction, Request, Response } from "express";
import { Measurement } from "../../models/measurement.js";
import { NotFoundError } from "../../utils/errors/404error.js";
import { Op } from "sequelize";

export async function getAll(req: Request, res: Response, next: NextFunction) {
  try {
    const measurements = await Measurement.findAll();

    if (!measurements || measurements.length === 0) {
      throw new NotFoundError("No measurements found.");
    }

    return res.status(200).json(measurements);
  } catch (error) {
    next(error);
  }
}
