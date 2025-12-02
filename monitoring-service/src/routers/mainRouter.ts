import { NextFunction, Router, Request, Response } from "express";
import { measurementRouter } from "./measurementRouter.js";
import { hourlyRouter } from "./hourlyRouter.js";
import { deleteDeviceMeasurement } from "../controller/deleteDeviceMeasurement.js";
import { createDeviceMeasurement } from "../controller/createDeviceMeasurement.js";

export const mainRouter = Router();

mainRouter.use("/measurement", measurementRouter);
mainRouter.use("/hourlyTotals", hourlyRouter);
mainRouter.delete("/deleteDeviceMeasurement/:id", deleteDeviceMeasurement);
mainRouter.post("/createDeviceMeasurement", createDeviceMeasurement);