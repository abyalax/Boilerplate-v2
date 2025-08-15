import { createEmployee, deleteEmployee, getEmployee, getEmployeeByID, updateEmployee } from "./employee.controller";
import { catchMethodNotAllowed } from "~/common/middleware/catch.middleware";
import { createRouter } from "~/common/http/router";

export const employeeRoutes = createRouter();

employeeRoutes.get("/employees", getEmployee);
employeeRoutes.get("/employees/:id", getEmployeeByID);
employeeRoutes.post("/employees", createEmployee);
employeeRoutes.patch("/employees/:id", updateEmployee);
employeeRoutes.delete("/employees/:id", deleteEmployee);

employeeRoutes.all("/employees", catchMethodNotAllowed)