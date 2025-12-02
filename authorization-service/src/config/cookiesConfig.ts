import { CookieOptions } from "express";

const isProd = process.env.NODE_ENV === "production";

export const accessCookieOpts: CookieOptions = {
  httpOnly: true,
  secure: isProd,              
  sameSite: isProd ? "none" : "lax",
  domain: ".ehousing.local",
  path: "/",
  maxAge: 15 * 60 * 1000,
};

export const refreshCookieOpts: CookieOptions = {
  httpOnly: true,
  secure: isProd,
  sameSite: isProd ? "none" : "lax",
  domain: ".ehousing.local",
  path: "/",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};
