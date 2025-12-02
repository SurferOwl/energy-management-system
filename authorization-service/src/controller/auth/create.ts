import { NextFunction, Request, Response } from "express";
import { Auth } from "../../models/auth.js";
import { BadRequestError } from "../../utils/errors/400error.js";
import argon2 from "argon2";
import { ForbiddenError } from "../../utils/errors/403error.js";
import { UnauthorizedError } from "../../utils/errors/401error.js";
import { ch } from "../../config/connectToBroker.js";

export async function create(req: Request, res: Response, next: NextFunction) {
    const { username, password, role, firstName, lastName } = req.body;

    try {

        if (!username || !password || !firstName || !lastName)
            throw new BadRequestError("Please provide the username, password, first name, last name");

        let newAuth;

        const hashedPassword = await argon2.hash(password);

        if (role) {
            newAuth = await Auth.create({
                username: username,
                password: hashedPassword,
                role: role
            });
        }
        else {
            newAuth = await Auth.create({
                username: username,
                password: hashedPassword,
                role: "client"
            });
        }

        if (!newAuth)
            return res.status(500).json({ message: "Couldn't create the auth." })


        const userData = {
            id: newAuth.id,
            firstName: firstName,
            lastName: lastName
        }

        console.log(newAuth.id)

        ch.publish("auth.events", "auth.created", Buffer.from(JSON.stringify(userData)), { persistent: true });

        return res.status(200).json(newAuth);
    } catch (error) {
        next(error);
    }
}