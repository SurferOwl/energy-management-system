import { NextFunction, Request, Response } from "express";
import { Measurement } from "../../models/measurement.js";
import { BadRequestError } from "../../utils/errors/400error.js";
import { NotFoundError } from "../../utils/errors/404error.js";
import { UnauthorizedError } from "../../utils/errors/401error.js";
import { ForbiddenError } from "../../utils/errors/403error.js";

export async function deleteByDeviceMeasurement(req: Request, res: Response, next: NextFunction) {
    const { id } = req.params;

    try {

        const callerRole = (req.headers['x-auth-role'] as string | undefined)?.toLowerCase();
        if (!callerRole) throw new UnauthorizedError("Missing X-Auth-Role");

        if (callerRole !== "admin") {
            throw new ForbiddenError("Only admins can do that.");
        }

        const measurements = await Measurement.findAll({
            where: { deviceId: id },
        });

        if (measurements.length === 0) {
            throw new NotFoundError("No measurements found for this device.");
        }

        await Measurement.destroy({ where: { deviceId: id } });

        console.log("Because the device was deleted the measurement was also deleted.")

        return res.status(200).json(measurements);
    } catch (error) {
        next(error);
    }
}