import { NextFunction, Request, Response } from "express";
import { Auth } from "../../models/auth.js";
import { BadRequestError } from "../../utils/errors/400error.js";
import { NotFoundError } from "../../utils/errors/404error.js";
import { UnauthorizedError } from "../../utils/errors/401error.js";
import { ForbiddenError } from "../../utils/errors/403error.js";

export async function patch(req: Request, res: Response, next: NextFunction) {
    const updates = req.body;
    const {id} = req.params;

    try {

        const auth = await Auth.findByPk(id);
        
        if (!auth)
            throw new NotFoundError("The auth can't be found.")

        await auth.update(updates);

        return res.status(200).json(auth);
    } catch (error) {
        next(error);
    }
}