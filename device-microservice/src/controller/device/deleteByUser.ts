import { NextFunction, Request, Response } from "express";
import { Device } from "../../models/device.js";
import { BadRequestError } from "../../utils/errors/400error.js";
import { NotFoundError } from "../../utils/errors/404error.js";
import { UnauthorizedError } from "../../utils/errors/401error.js";
import { ForbiddenError } from "../../utils/errors/403error.js";

export async function deleteByUserDevice(req: Request, res: Response, next: NextFunction) {
    const { id } = req.params;

    try {

        const devices = await Device.findAll({
            where: { userId: id },
        });

        if (devices.length === 0) {
            throw new NotFoundError("No devices found for this user.");
        }

        await Device.destroy({ where: { userId: id } });

        console.log("Because the user was deleted the device was also deleted.")

        return res.status(200).json(devices);
    } catch (error) {
        next(error);
    }
}