import { NextFunction, Router, Request, Response } from "express";
import { deviceRouter } from "./deviceRouter.js";

export const mainRouter = Router();

mainRouter.use("/device", deviceRouter);