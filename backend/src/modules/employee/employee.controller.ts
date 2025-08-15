import { prisma } from "~/common/infrastructure/database/prisma";
import type { Request } from "express";
import type { Employee } from "generated";
import { NotFoundException } from "~/common/http/exception";
import type { TResponse } from "~/common/types/response";
import type { MetaResponse } from "~/common/types/meta";

type GetEmployee = TResponse<{ data: Employee[]; meta: MetaResponse }>;

export const getEmployee = async (req: Request): Promise<GetEmployee> => {
  const page = parseInt(req.query.page as string) || 1;
  const per_page = parseInt(req.query.per_page as string) || 10;
  const skip = (page - 1) * per_page;
  const search = req.query.search as string;
  const total = await prisma.employee.count({
    where: {
      name: {
        contains: search,
        mode: "insensitive",
      },
    },
  });
  const employees = await prisma.employee.findMany({
    where: {
      name: {
        contains: search,
        mode: "insensitive",
      },
    },
    take: per_page,
    skip,
  });

  const total_pages = Math.ceil(total / per_page);
  return {
    statusCode: 200,
    message: "Success Get Employees",
    data: {
      data: employees,
      meta: {
        page,
        per_page,
        total_count: total,
        total_pages: total_pages,
      },
    },
  };
};

export const getEmployeeByID = async (req: Request): Promise<TResponse<Employee>> => {
  const id = req.params.id;
  const employee = await prisma.employee.findUnique({
    where: { id },
  });
  if (!employee) throw new NotFoundException("Employee Not Found");
  return {
    message: "Success Get Employee",
    data: employee,
  };
};

export const createEmployee = async (req: Request) => {
  const employee = req.body;
  const created = await prisma.employee.create({
    data: employee,
  });
  return {
    message: "Success Create Employee",
    data: created,
  };
};

export const updateEmployee = async (req: Request) => {
  const id = req.params.id;
  const employee: Partial<Employee> = req.body;
  const updated = await prisma.employee.update({
    where: { id },
    data: {
      name: employee.name,
      phone: employee.phone,
      position: employee.position,
      image: employee.image,
      division: {
        connect: { id: employee.divisionId },
      },
    },
  });

  return {
    message: "Success Update Employee",
    data: updated,
  };
};

export const deleteEmployee = async (req: Request) => {
  const id = req.params.id;
  const deleted = await prisma.employee.delete({
    where: { id },
  });
  return {
    message: "Success Delete Employee",
    data: deleted,
  };
};
