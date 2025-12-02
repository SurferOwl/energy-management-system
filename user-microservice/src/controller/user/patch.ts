import { NextFunction, Request, Response } from "express";
import { User } from "../../models/user.js";
import { BadRequestError } from "../../utils/errors/400error.js";
import { NotFoundError } from "../../utils/errors/404error.js";
import argon2 from "argon2";
import { capitalize } from "../../utils/functions/capitalize.js";
import { UnauthorizedError } from "../../utils/errors/401error.js";
import { ForbiddenError } from "../../utils/errors/403error.js";

export async function patch(req: Request, res: Response, next: NextFunction) {
  const { id } = req.params;
  const { firstName, lastName } = req.body;

  try {

    const callerRole = (req.headers['x-auth-role'] as string | undefined)?.toLowerCase();
    if (!callerRole) throw new UnauthorizedError("Missing X-Auth-Role" );
        
    if (callerRole !== "admin") {
      throw new ForbiddenError("Only admins can do that.");
    }

    const user = await User.findByPk(id);
    if (!user) throw new NotFoundError("User not found.");

    if (firstName !== undefined) user.firstName = capitalize(firstName);
    if (lastName !== undefined) user.lastName = capitalize(lastName);
    await user.save();

    return res.status(200).json(user);
  } catch (error) {
    next(error);
  }
}
