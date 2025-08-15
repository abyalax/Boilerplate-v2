import type { MetaRequest, MetaResponse } from "~/common/types/meta";
import type { Division } from "../division/type";

export interface Employee {
  id: string;
  name: string;
  phone: string;
  division: Division;
  divisionId?: string;
  email: string;
  position: string;
  createdAt?: string;
  updatedAt?: string;
}

export type QueryEmployee = MetaRequest<Employee>;

export type EmployeePaginated = {
  data: Employee[];
  meta: MetaResponse;
};
