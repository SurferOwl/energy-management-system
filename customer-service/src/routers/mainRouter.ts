import { NextFunction, Router, Request, Response } from "express";
import { userRouter } from "./userRouter.js";

export const mainRouter = Router();

mainRouter.use("/user", userRouter);