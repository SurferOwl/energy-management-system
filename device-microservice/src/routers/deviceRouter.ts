import { Router } from "express";
import { deleteDevice } from "../controller/device/delete.js";
import { getById } from "../controller/device/getById.js";
import { patch } from "../controller/device/patch.js";
import { getAll } from "../controller/device/getAll.js";
import { create } from "../controller/device/create.js";
import { deleteByUserDevice } from "../controller/device/deleteByUser.js";
import { createId } from "../controller/device/createUserId.js";
import { deleteId } from "../controller/device/deleteUserId.js";

export const deviceRouter = Router();

deviceRouter.get("/getById/:id", getById);
deviceRouter.post("/create", create);
deviceRouter.delete("/delete/:id", deleteDevice);
deviceRouter.delete("/deleteByUserDevice/:id", deleteByUserDevice);
deviceRouter.put("/patch/:id", patch);
deviceRouter.get("/getAll", getAll);
deviceRouter.post("/createUserDevice", createId)
deviceRouter.delete("/deleteUserDevice/:id", deleteId);