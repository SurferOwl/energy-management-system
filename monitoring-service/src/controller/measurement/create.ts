import { NextFunction, Request, Response } from "express";
import { Measurement } from "../../models/measurement.js";
import { BadRequestError } from "../../utils/errors/400error.js";
import argon2 from "argon2";
import { capitalize } from "../../utils/functions/capitalize.js";
import { UnauthorizedError } from "../../utils/errors/401error.js";
import { ForbiddenError } from "../../utils/errors/403error.js";

export async function create(req: Request, res: Response, next: NextFunction) {
  const { measurementW, deviceId, timestamp } = req.body;

  try {

    if (!measurementW) {
      throw new BadRequestError(
        "Please provide measurementW field"
      );
    }

    const newMeasurement = await Measurement.create(
      {
        deviceId: deviceId,
        measurementW: measurementW,
        timestamp: timestamp
      }
    );

    return res.status(201).json(newMeasurement);
  } catch (error) {
    next(error);
  }
}
