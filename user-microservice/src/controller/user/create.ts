import { NextFunction, Request, Response } from "express";
import { User } from "../../models/user.js";
import { BadRequestError } from "../../utils/errors/400error.js";
import argon2 from "argon2";
import { capitalize } from "../../utils/functions/capitalize.js";
import { UnauthorizedError } from "../../utils/errors/401error.js";
import { ForbiddenError } from "../../utils/errors/403error.js";

export async function create(req: Request, res: Response, next: NextFunction) {
  const { id, firstName, lastName } = req.body;

  try {

    if (!firstName || !lastName) {
      throw new BadRequestError(
        "Please provide first name, last name"
      );
    }

    const newUser = await User.create(
      {
        id: id,
        firstName: capitalize(firstName),
        lastName: capitalize(lastName),
      }
    );

    return res.status(201).json(newUser);
  } catch (error) {
    next(error);
  }
}
