import { NextFunction, Request, Response } from "express";
import { Auth } from "../../models/auth.js";
import { BadRequestError } from "../../utils/errors/400error.js";
import { generateTokens } from "../../utils/auth/genetateTokens.js";
import { accessCookieOpts, refreshCookieOpts } from "../../config/cookiesConfig.js";

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { username, password } = req.body;

    const plainAuth = await Auth.findOne({ where: { username } });
    if (!plainAuth) throw new BadRequestError("Invalid username or password");

    const ok = await (plainAuth as any).verifyPassword(password);
    if (!ok) throw new BadRequestError("Invalid username or password");

    const { accessToken, refreshToken } = generateTokens(
      plainAuth.id.toString(),
      plainAuth.role
    );

    return res
      .cookie("accessToken", accessToken, accessCookieOpts)
      .cookie("refreshToken", refreshToken, refreshCookieOpts)
      .status(200)
      .json({
        auth: plainAuth
      });
  } catch (err) {
    next(err);
  }
}
