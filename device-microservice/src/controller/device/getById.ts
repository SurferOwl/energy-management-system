import { NextFunction, Request, Response } from "express";
import { Device } from "../../models/device.js";
import { BadRequestError } from "../../utils/errors/400error.js";
import { NotFoundError } from "../../utils/errors/404error.js";

export async function getById(req: Request, res: Response, next: NextFunction) {
    const { id } = req.params;

    try {

        const device = await Device.findByPk(id);

        if (!device)
            throw new NotFoundError("The device can't be found.")

        return res.status(200).json(device);
    } catch (error) {
        next(error);
    }
}