import jwt from "jsonwebtoken";
import { JwtPayload } from "../types/jwtPayload.js";

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET!;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET!;

export function signAccessToken(sub: string, role: string) {
  return jwt.sign({ sub, role } as JwtPayload, ACCESS_SECRET, {
    algorithm: "HS256",
    expiresIn: "15m",               
  });
}

export function signRefreshToken(sub: string, role: string) {
  return jwt.sign({ sub, role } as JwtPayload, REFRESH_SECRET, {
    algorithm: "HS256",
    expiresIn: "7d",                 
  });
}

export function generateTokens(sub: string, role: string) {
  return {
    accessToken:  signAccessToken(sub, role),
    refreshToken: signRefreshToken(sub, role),
  };
}