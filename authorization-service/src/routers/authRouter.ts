import { Router } from "express";
import { auth } from "../utils/auth/auth.js";
import { create } from "../controller/auth/create.js";
import { getById } from "../controller/auth/getById.js";
import { deleteAuth } from "../controller/auth/delete.js";
import { patch } from "../controller/auth/patch.js";
import { getAll } from "../controller/auth/getAll.js";
import { login } from "../controller/auth/login.js";

export const authRouter = Router();

authRouter.get("/getById/:id", getById);
authRouter.post("/create", auth(["admin"]), create);
authRouter.delete("/delete/:id", auth(["admin"]), deleteAuth);
authRouter.put("/patch/:id", auth(["admin"]), patch);
authRouter.post("/login", login);
authRouter.get("/getAll", getAll);