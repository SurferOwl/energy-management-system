import { NextFunction, Request, Response } from "express";
import { Device } from "../../models/device.js";
import { BadRequestError } from "../../utils/errors/400error.js";
import { NotFoundError } from "../../utils/errors/404error.js";

export async function patch(req: Request, res: Response, next: NextFunction) {
    const updates = req.body;
    const {id} = req.params;

    try {

        const device = await Device.findByPk(id);
        
        if (!device)
            throw new NotFoundError("The device can't be found.")

        await device.update(updates);

        return res.status(200).json(device);
    } catch (error) {
        next(error);
    }
}