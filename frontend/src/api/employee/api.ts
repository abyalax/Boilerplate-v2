import type { MetaResponse } from "~/common/types/meta";
import type { Employee, QueryEmployee } from "./type";
import { api } from "~/lib/axios";
import type { TResponse } from "~/common/types/response";

export const getEmployees = async (params: QueryEmployee): Promise<TResponse<{ data: Employee[]; meta: MetaResponse }>> => {
  console.log("fetch api");
  const res = await api.get("/api/employees", { params });
  return res.data;
};

export const getEmployeeByID = async (params: { id: string }): Promise<TResponse<Employee>> => {
  console.log("fetch api");
  const res = await api.get(`/api/employees/${params.id}`);
  return res.data;
};
