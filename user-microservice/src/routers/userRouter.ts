import { Router } from "express";
import { create } from "../controller/user/create.js";
import { getById } from "../controller/user/getById.js";
import { deleteUser } from "../controller/user/delete.js";
import { patch } from "../controller/user/patch.js";
import { getAll } from "../controller/user/getAll.js";

export const userRouter = Router();

userRouter.get("/getById/:id", getById);
userRouter.post("/create", create);
userRouter.delete("/delete/:id", deleteUser);
userRouter.put("/patch/:id", patch);
userRouter.get("/getAll", getAll);