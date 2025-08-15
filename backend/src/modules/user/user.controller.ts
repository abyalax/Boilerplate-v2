import { NotFoundException, UnauthorizedException } from "~/common/http/exception";
import { prisma } from "~/common/infrastructure/database/prisma";
import type { Request } from "express";

export const getProfile = async (req: Request) => {
  const user = req.user;
  if (!user) throw new UnauthorizedException("User Not Authorized");
  if (!user.id) throw new NotFoundException("ID User does'nt set");
  return await prisma.user.findFirstOrThrow({
    where: { id: req.user.id },
    select: {
      id: true,
      name: true,
      username: true,
      email: true,
      phone: true,
    },
  });
};
