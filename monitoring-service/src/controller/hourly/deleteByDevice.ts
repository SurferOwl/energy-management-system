import { NextFunction, Request, Response } from "express";
import { BadRequestError } from "../../utils/errors/400error.js";
import { NotFoundError } from "../../utils/errors/404error.js";
import { UnauthorizedError } from "../../utils/errors/401error.js";
import { ForbiddenError } from "../../utils/errors/403error.js";
import { HourlyTotal } from "../../models/hourlyTotal.js";

export async function deleteByDeviceHourlyTotal(req: Request, res: Response, next: NextFunction) {
    const { id } = req.params;

    try {

        const callerRole = (req.headers['x-auth-role'] as string | undefined)?.toLowerCase();
        if (!callerRole) throw new UnauthorizedError("Missing X-Auth-Role");

        if (callerRole !== "admin") {
            throw new ForbiddenError("Only admins can do that.");
        }

        const hourlyTotals = await HourlyTotal.findAll({
            where: { deviceId: id },
        });

        if (hourlyTotals.length === 0) {
            throw new NotFoundError("No hourlyTotals found for this device.");
        }

        await HourlyTotal.destroy({ where: { deviceId: id } });

        console.log("Because the device was deleted the hourlyTotal was also deleted.")

        return res.status(200).json(hourlyTotals);
    } catch (error) {
        next(error);
    }
}