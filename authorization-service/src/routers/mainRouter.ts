import { NextFunction, Router, Request, Response } from "express";
import { authRouter } from "./authRouter.js";

export const mainRouter = Router();

mainRouter.use("/auth", authRouter);