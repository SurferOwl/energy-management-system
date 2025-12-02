import { NextFunction, Router, Request, Response } from "express";
import { router } from "./generatorRouter.js";

export const mainRouter = Router();

mainRouter.use("/generator", router);