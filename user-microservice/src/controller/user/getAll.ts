import { NextFunction, Request, Response } from "express";
import { User } from "../../models/user.js";
import { NotFoundError } from "../../utils/errors/404error.js";
import { Op } from "sequelize";

export async function getAll(req: Request, res: Response, next: NextFunction) {
  try {
    const users = await User.findAll();

    if (!users || users.length === 0) {
      throw new NotFoundError("No users found.");
    }

    return res.status(200).json(users);
  } catch (error) {
    next(error);
  }
}
