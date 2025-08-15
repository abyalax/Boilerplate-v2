import { catchMethodNotAllowed } from "~/common/middleware/catch.middleware";
import {createDivision, deleteDivision, getDivision, getDivisionByID, updateDivision} from "./division.controller"
import { createRouter } from "~/common/http/router";

export const divisionRoutes = createRouter()

divisionRoutes.get("/divisions", getDivision);
divisionRoutes.get("/divisions/:id", getDivisionByID);
divisionRoutes.post("/divisions", createDivision);
divisionRoutes.patch("/divisions/:id", updateDivision);
divisionRoutes.delete("/divisions/:id", deleteDivision);

divisionRoutes.all("/divisions", catchMethodNotAllowed)