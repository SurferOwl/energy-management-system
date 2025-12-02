import { NextFunction, Request, Response } from "express";
import { Measurement } from "../../models/measurement.js";
import { NotFoundError } from "../../utils/errors/404error.js";

export async function getById(req: Request, res: Response, next: NextFunction) {
  const { id } = req.params;

  try {
    const measurement = await Measurement.findByPk(id);

    if (!measurement) {
      throw new NotFoundError("The measurement can't be found.");
    }

    return res.status(200).json(measurement);
  } catch (error) {
    next(error);
  }
}
