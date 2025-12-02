import { NextFunction, Request, Response } from "express";
import { Auth } from "../../models/auth.js";
import { verifyAccess, verifyRefresh } from "./verifyTokets.js";
import { generateTokens } from "./genetateTokens.js";
import { msUntilExpiry } from "../functions/untilExpiry.js";
import { accessCookieOpts, refreshCookieOpts } from "../../config/cookiesConfig.js";
import { UnauthorizedError } from "../errors/401error.js";
import { ForbiddenError } from "../errors/403error.js";

export function auth(allowed = ["client","admin"]) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const accessToken  = req.headers.cookie?.split("; ").find(c => c.startsWith("accessToken="))?.split("=")[1];
      const refreshToken = req.headers.cookie?.split("; ").find(c => c.startsWith("refreshToken="))?.split("=")[1];

      if (!accessToken && !refreshToken) {
        throw new UnauthorizedError("Unauthorized: please log in");
      }

      if (accessToken) {
        try {
          const payload = verifyAccess(accessToken);
          if (!allowed.includes(payload.role)) {
            throw new ForbiddenError("Forbidden: role not allowed");
          }

          const auth = await Auth.findByPk(Number(payload.sub));
          if (!auth) throw new UnauthorizedError("Unauthorized: please log in. Err Access Token.");

          (req as any).auth = { authId: auth.id, role: auth.role };
         
         console.log((req as any).auth);

          return next();
        } catch(err) {
          return next(err);
        }
      }

      if (!refreshToken) {
        throw new UnauthorizedError("Unauthorized: please log in. Err Refresh Token1.");
      }

      try {
        const payload = verifyRefresh(refreshToken);
        if (!allowed.includes(payload.role)) {
          throw new ForbiddenError("Forbidden: role not allowed");
        }
        const auth = await Auth.findByPk(Number(payload.sub));
        if (!auth) throw new UnauthorizedError("Unauthorized: auth is not active. Err Refresh Token2.");

        const { exp } = verifyRefresh(refreshToken);
        const rotateRefresh = msUntilExpiry(exp) < 24 * 60 * 60 * 1000;

        const { accessToken: newAT, refreshToken: newRT } = generateTokens(auth.id.toString(), auth.role);
        res.cookie("accessToken", newAT, accessCookieOpts);

        if (rotateRefresh) {
          res.cookie("refreshToken", newRT, refreshCookieOpts);
        }

        (req as any).auth = { authId: auth.id, role: auth.role };
        return next();
      } catch(err) {

        res.clearCookie("accessToken",  { path: "/" });
        res.clearCookie("refreshToken", { path: "/" });
        return next(err);

      }
    } catch (err) {
      return next(err);
    }
  };
}
