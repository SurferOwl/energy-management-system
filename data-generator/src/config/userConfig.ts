import { Request, Response, NextFunction } from "express";

export function requireUser(req: Request, res: Response, next: NextFunction) {
  const uid = req.get("X-Auth-UserId");
  if (!uid) return res.status(401).json({ message: "Unauthorized" });
  (req as any).userId = Number(uid);
  next();
}