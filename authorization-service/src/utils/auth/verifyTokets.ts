import jwt from "jsonwebtoken";
import { JwtPayload } from "../types/jwtPayload.js";

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET!;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET!;

export function verifyAccess(token: string) {
  return jwt.verify(token, ACCESS_SECRET) as JwtPayload & { iat: number; exp: number };
}

export function verifyRefresh(token: string) {
  return jwt.verify(token, REFRESH_SECRET) as JwtPayload & { iat: number; exp: number };
}