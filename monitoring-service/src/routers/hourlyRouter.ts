import { Router } from "express";
import { create } from "../controller/hourly/create.js";
import { getById } from "../controller/hourly/getById.js";
import { patch } from "../controller/hourly/patch.js";
import { getAll } from "../controller/hourly/getAll.js";
import { getByDeviceAndDate } from "../controller/hourly/getByDeviceAndDate.js";
import { upsert } from "../controller/hourly/upsert.js";
import { deleteByDeviceHourlyTotal } from "../controller/hourly/deleteByDevice.js";

export const hourlyRouter = Router();

hourlyRouter.get("/getById/:id", getById);
hourlyRouter.post("/create", create);
hourlyRouter.post("/upsert", upsert);
hourlyRouter.put("/patch", patch);
hourlyRouter.get("/getAll", getAll);
hourlyRouter.get("/byDevice", getByDeviceAndDate);
hourlyRouter.delete("/deleteByDevice", deleteByDeviceHourlyTotal);