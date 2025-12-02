import { NextFunction, Request, Response } from "express";
import { Device } from "../../models/device.js";
import { BadRequestError } from "../../utils/errors/400error.js";
import { UnauthorizedError } from "../../utils/errors/401error.js";
import { ForbiddenError } from "../../utils/errors/403error.js";
import { UserDevice } from "../../models/userId.js";

export async function createId(req: Request, res: Response, next: NextFunction) {
    const { id } = req.body;

    try {

        if (!id)
            throw new BadRequestError("Please provide all the details");

        let newId;

        newId = await UserDevice.create(
            {
                id: id
            }
        )

        return res.status(200).json(newId);
    } catch (error) {
        next(error);
    }
}