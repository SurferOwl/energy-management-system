import { NextFunction, Request, Response } from "express";
import { Device } from "../../models/device.js";
import { NotFoundError } from "../../utils/errors/404error.js";
import { Op } from "sequelize";

export async function getAll(req: Request, res: Response, next: NextFunction) {
  try {
    const devices = await Device.findAll();

    if (!devices || devices.length === 0) {
      throw new NotFoundError("No devices found.");
    }

    return res.status(200).json(devices);
  } catch (error) {
    next(error);
  }
}
