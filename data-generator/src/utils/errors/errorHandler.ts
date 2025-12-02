import { NextFunction, Request, Response } from 'express';
import { PostgresError } from './postgresError.js';
import { NotFoundError } from './404error.js';
import { BadRequestError } from './400error.js';
import { UnauthorizedError } from './401error.js';
import { ForbiddenError } from './403error.js';
import { ConflictError } from './409error.js';

export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
    if (
        err instanceof NotFoundError ||
        err instanceof BadRequestError ||
        err instanceof UnauthorizedError ||
        err instanceof ForbiddenError ||
        err instanceof ConflictError
    ) {
        return res.status(err.statusCode).json({ message: err.message });
    } else if (err instanceof PostgresError) {
        return res.status(err.statusCode).json({ message: `${err.name}: ${err.message}` });
    } else {
        return res.status(500).json({ message: `Internal Server Error: ${err.message}` });
    }
};
