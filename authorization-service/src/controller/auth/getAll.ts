import { NextFunction, Request, Response } from "express";
import { Auth } from "../../models/auth.js";
import { BadRequestError } from "../../utils/errors/400error.js";
import { NotFoundError } from "../../utils/errors/404error.js";

export async function getAll(req: Request, res: Response, next: NextFunction) {
    const { id } = req.params;

    try {

        const auths = await Auth.findAll();

        if (!auths)
            throw new NotFoundError("The auths can't be found.")

        return res.status(200).json(auths);
    } catch (error) {
        next(error);
    }
}