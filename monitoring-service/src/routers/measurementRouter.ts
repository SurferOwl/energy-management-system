import { Router } from "express";
import { create } from "../controller/measurement/create.js";
import { getById } from "../controller/measurement/getById.js";
import { patch } from "../controller/measurement/patch.js";
import { getAll } from "../controller/measurement/getAll.js";
import { getAllBetween } from "../controller/measurement/getAllBetween.js";
import { deleteByDeviceMeasurement } from "../controller/measurement/deleteByDevice.js";

export const measurementRouter = Router();

measurementRouter.get("/getById/:id", getById);
measurementRouter.post("/create", create);
measurementRouter.put("/patch/:id", patch);
measurementRouter.get("/getAll", getAll);
measurementRouter.get("/getAllBetween", getAllBetween);
measurementRouter.delete("/deleteByDevice", deleteByDeviceMeasurement);