import { Request, Response, Router } from "express";
import { Auth } from "../models/auth.js";
import { verifyAccess, verifyRefresh } from "../utils/auth/verifyTokets.js";
import { generateTokens } from "../utils/auth/genetateTokens.js";
import { msUntilExpiry } from "../utils/functions/untilExpiry.js";
import { accessCookieOpts, refreshCookieOpts } from "../config/cookiesConfig.js";

export const forwardAuth = Router();

forwardAuth.get("/verify", async (req: Request, res: Response) => {
  const allowed = ["client", "admin"];

  const cookie = req.headers.cookie || "";
  const get = (name: string) =>
    cookie.split("; ").find(c => c.startsWith(name + "="))?.split("=")[1];

  const accessToken  = get("accessToken");
  const refreshToken = get("refreshToken");

  console.log("Forward auth attempt:", {
    accessToken,
    refreshToken
  });
  
  const allow = (authId: string, role: string) => {
    const roleLc = role.toLowerCase();
    if (!allowed.includes(roleLc)) {
      return res.status(403).send("Forbidden: role not allowed");
    }
    res.setHeader("X-Auth-UserId", authId);
    res.setHeader("X-Auth-Role", roleLc);
    return res.status(200).send("OK");
  };

  try {
    if (!accessToken && !refreshToken) {
      return res.status(401).send("Unauthorized: please log in");
    }

    if (accessToken) {
      try {
        const payload = verifyAccess(accessToken);
        const auth = await Auth.findByPk(Number(payload.sub));
        if (!auth) return res.status(401).send("Unauthorized: invalid access token");
        return allow(auth.id.toString(), auth.role);
      } catch {
        return res.status(401).send("Unauthorized: invalid access token");
      }
    }

    if (!refreshToken) {
      return res.status(401).send("Unauthorized: missing refresh token");
    }

    try {
      const payload = verifyRefresh(refreshToken);
      const auth = await Auth.findByPk(Number(payload.sub));
      if (!auth) return res.status(401).send("Unauthorized: auth not active");

      const rotateRefresh = msUntilExpiry(payload.exp) < 24 * 60 * 60 * 1000;

      const { accessToken: newAT, refreshToken: newRT } = generateTokens(auth.id.toString(), auth.role);

      res.cookie("accessToken", newAT, accessCookieOpts);
      if (rotateRefresh) res.cookie("refreshToken", newRT, refreshCookieOpts);

      return allow(auth.id.toString(), auth.role);
    } catch {
      res.clearCookie("accessToken",  { path: "/" });
      res.clearCookie("refreshToken", { path: "/" });
      return res.status(401).send("Unauthorized: invalid refresh token");
    }
  } catch {
    return res.status(401).send("Unauthorized");
  }
});
