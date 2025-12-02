import { NextFunction, Request, Response } from "express";
import { User } from "../../models/user.js";
import { NotFoundError } from "../../utils/errors/404error.js";

export async function getById(req: Request, res: Response, next: NextFunction) {
  const { id } = req.params;

  try {
    const user = await User.findByPk(id);

    if (!user) {
      throw new NotFoundError("The user can't be found.");
    }

    return res.status(200).json(user);
  } catch (error) {
    next(error);
  }
}
