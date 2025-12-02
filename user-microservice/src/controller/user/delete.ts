import { NextFunction, Request, Response } from "express";
import { User } from "../../models/user.js";
import { BadRequestError } from "../../utils/errors/400error.js";
import { NotFoundError } from "../../utils/errors/404error.js";
import { UnauthorizedError } from "../../utils/errors/401error.js";
import { ForbiddenError } from "../../utils/errors/403error.js";

export async function deleteUser(req: Request, res: Response, next: NextFunction) {
    const { id } = req.params;

    try {

        const user = await User.findByPk(id);

        if (!user)
            throw new NotFoundError("The user can't be found.")

        await User.destroy({
            where: { id: id }
        });

        console.log("User deleted because of the auth.")

        return res.status(200).json(user);
    } catch (error) {
        next(error);
    }
}