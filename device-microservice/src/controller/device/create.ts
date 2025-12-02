import { NextFunction, Request, Response } from "express";
import { Device } from "../../models/device.js";
import { BadRequestError } from "../../utils/errors/400error.js";
import { UnauthorizedError } from "../../utils/errors/401error.js";
import { ForbiddenError } from "../../utils/errors/403error.js";
import { chMonitor } from "../../config/connectToBroker.js";

export async function create(req: Request, res: Response, next: NextFunction) {
    const { name, maxConsumption, userId } = req.body;

    try {

        const callerRole = (req.headers['x-auth-role'] as string | undefined)?.toLowerCase();
        if (!callerRole) throw new UnauthorizedError("Missing X-Auth-Role" );
        
        if (callerRole !== "admin") {
            throw new ForbiddenError("Only admins can do that.");
        }

        if (!name || !maxConsumption)
            throw new BadRequestError("Please provide all the details");

        let newDevice;


        newDevice = await Device.create(
            {
                name: name,
                maxConsumption: maxConsumption,
                userId: userId
            }
        )

        chMonitor.publish("device.events", "device.created", Buffer.from(JSON.stringify(newDevice)), { persistent: true });

        return res.status(200).json(newDevice);
    } catch (error) {
        next(error);
    }
}