import express from 'express';
import cors from 'cors';
import requestIp from 'request-ip';
import morgan from 'morgan';
import { mainRouter } from '../../routers/mainRouter.js';
import { errorHandler } from "../../utils/errors/errorHandler.js"
import { forwardAuth } from '../../routers/forwardAuth.js';

const app = express();

export const createServer = async () => {
  try {

    app.use(cors({ origin: true, credentials: true }));

    app.use(express.json({ limit: '500mb' }));
    app.use(express.urlencoded({ limit: '500mb', extended: true }));

    app.use(requestIp.mw());
    app.use(morgan('dev'));

    app.use("/api", mainRouter);
    app.use("/auth", forwardAuth);

    app.use(errorHandler);

    return app;
  } catch (error) {
    console.error(error);
    throw error;
  }
};


