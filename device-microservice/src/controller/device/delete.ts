import { NextFunction, Request, Response } from "express";
import { Device } from "../../models/device.js";
import { BadRequestError } from "../../utils/errors/400error.js";
import { NotFoundError } from "../../utils/errors/404error.js";
import { UnauthorizedError } from "../../utils/errors/401error.js";
import { ForbiddenError } from "../../utils/errors/403error.js";
import { chMonitor } from "../../config/connectToBroker.js";

export async function deleteDevice(req: Request, res: Response, next: NextFunction) {
    const { id } = req.params;

    try {

        const callerRole = (req.headers['x-auth-role'] as string | undefined)?.toLowerCase();
        if (!callerRole) throw new UnauthorizedError("Missing X-Auth-Role" );
        
        if (callerRole !== "admin") {
            throw new ForbiddenError("Only admins can do that.");
        }

        const device = await Device.findByPk(id);

        if (!device)
            throw new NotFoundError("The device can't be found.")

        await Device.destroy({
            where: { id: id }
        });

        chMonitor.publish("device.events", "device.deleted", Buffer.from(JSON.stringify(device)), { persistent: true });

        return res.status(200).json(device);
    } catch (error) {
        next(error);
    }
}