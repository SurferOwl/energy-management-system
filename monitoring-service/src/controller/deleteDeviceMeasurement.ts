import { NextFunction, Request, Response } from "express";
import { DeviceMeasurement } from "../models/deviceId.js";
import { NotFoundError } from "../utils/errors/404error.js";


export async function deleteDeviceMeasurement(req: Request, res: Response, next: NextFunction) {
    const { id } = req.params;

    try {

        const d = await DeviceMeasurement.findAll({
            where: { id: id },
        });

        if (d.length === 0) {
            throw new NotFoundError("No measurements found for this device.");
        }

        await DeviceMeasurement.destroy({ where: { id: id } });

        console.log("Because the device was deleted the device measurement was also deleted.")

        return res.status(200).json(d);
    } catch (error) {
        next(error);
    }
}