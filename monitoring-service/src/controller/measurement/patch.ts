import { NextFunction, Request, Response } from "express";
import { Measurement } from "../../models/measurement.js";
import { BadRequestError } from "../../utils/errors/400error.js";
import { NotFoundError } from "../../utils/errors/404error.js";
import argon2 from "argon2";
import { capitalize } from "../../utils/functions/capitalize.js";
import { UnauthorizedError } from "../../utils/errors/401error.js";
import { ForbiddenError } from "../../utils/errors/403error.js";
import { timeStamp } from "console";

export async function patch(req: Request, res: Response, next: NextFunction) {
  const { id } = req.params;
  const { measurementW, timestamp } = req.body;

  try {

    const measurement = await Measurement.findByPk(id);
    if (!measurement) throw new NotFoundError("Measurement not found.");

    if (measurementW !== undefined) measurement.measurementW = measurementW;
    if (timestamp !== undefined) measurement.timestamp = timestamp;
    await measurement.save();

    return res.status(200).json(measurement);
  } catch (error) {
    next(error);
  }
}
