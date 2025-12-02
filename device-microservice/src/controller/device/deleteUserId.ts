import { NextFunction, Request, Response } from "express";
import { Device } from "../../models/device.js";
import { BadRequestError } from "../../utils/errors/400error.js";
import { NotFoundError } from "../../utils/errors/404error.js";
import { UnauthorizedError } from "../../utils/errors/401error.js";
import { ForbiddenError } from "../../utils/errors/403error.js";
import { UserDevice } from "../../models/userId.js";

export async function deleteId(req: Request, res: Response, next: NextFunction) {
    const { id } = req.params;

    try {

        const d = await UserDevice.findByPk(id);

        if (!d)
            throw new NotFoundError("The id can't be found.")

        await UserDevice.destroy({
            where: { id: id }
        });

        return res.status(200).json(d);
    } catch (error) {
        next(error);
    }
}