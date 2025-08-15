import jwt from "jsonwebtoken";
import { UnauthorizedException } from "../http/exception";
import type { NextFunction, Request, Response } from "express";
import { prisma } from "../infrastructure/database/prisma";

export const AuthMiddleware = async (req: Request, _res: Response, next: NextFunction) => {
  console.log("📍 [AuthMiddleware] checking...");
  const { authorization } = req.headers;
  if (!authorization) throw new UnauthorizedException("Token Not Found");
  const token = authorization.split(" ")[1];
  const secret = process.env.JWT_SECRET;
  const jwtDecoded = jwt.verify(token, secret) as { id: string };
  if (!jwtDecoded) throw new UnauthorizedException("Token Invalid");
  const user = await prisma.user.findFirst({ where: { id: jwtDecoded.id } });
  req.user = user;
  next();
};
