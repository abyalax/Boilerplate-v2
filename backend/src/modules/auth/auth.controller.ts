import { NotFoundException, UnauthorizedException } from "~/common/http/exception";
import { prisma } from "~/common/infrastructure/database/prisma";
import type { Request } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export const register = async (req: Request) => {
  const hashedPassword = await bcrypt.hash(req.body.password, 10);
  return await prisma.user.create({
    data: {
      ...req.body,
      password: hashedPassword,
    },
    select: {
      id: true,
      name: true,
      username: true,
      email: true,
      phone: true,
    },
  });
};

export const login = async (req: Request) => {
  const data = await prisma.user.findUnique({
    where: {
      email: req.body.email,
    },
  });
  console.log({ data });
  if (!data) throw new NotFoundException("User not found");
  const isMatch = await bcrypt.compare(req.body.password, data.password);
  if (!isMatch) throw new UnauthorizedException("Password Incorrect");
  const secret = process.env.JWT_SECRET;
  // const expired = 60 * 60 * 24;
  const token = jwt.sign({id: data.id}, secret, {
    expiresIn: '1d',
    algorithm: "HS256",
  });
  console.log({ token });
  return {
    data: {
      token,
      user: {
        id: data.id,
        name: data.name,
        username: data.username,
        email: data.email,
        phone: data.phone,
      },
    },
  };
};
