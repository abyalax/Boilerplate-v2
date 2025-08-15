import { prisma } from "~/common/infrastructure/database/prisma";
import type { Request } from "express";
import { NotFoundException } from "~/common/http/exception";
import type {Division} from "generated"

export const getDivision = async (req: Request) => {
  const search = req.query.search as string;
  const divisions = await prisma.division.findMany({
    where: {
      name: {
        contains: search,
        mode: "insensitive",
      },
    },
  });

  return {
    message: "Success Get Divisions",
    data: {
      divisions,
    },
  };
};

export const getDivisionByID = async (req: Request) => {
  const id = req.params.id;
  const division = await prisma.division.findUnique({
    where: { id },
  });
  if (!division) throw new NotFoundException("Division Not Found");
  return {
    message: "Success Get Division",
    data: division,
  };
};

export const createDivision = async (req: Request) => {
  const Division = req.body;
  const created = await prisma.division.create({
    data: Division,
  });
  return {
    message: "Success Create Division",
    data: created,
  };
};

export const updateDivision = async (req: Request) => {
  const id = req.params.id;
  const division: Partial<Division> = req.body;
  const updated = await prisma.division.update({
    where: { id },
    data: {
      name: division.name,
    },
  });
  return {
    message: "Success Update Division",
    data: updated,
  };
};

export const deleteDivision = async (req: Request) => {
  const id = req.params.id;
  const deleted = await prisma.division.delete({
    where: { id },
  });
  return {
    message: "Success Delete Division",
    data: deleted,
  };
};
