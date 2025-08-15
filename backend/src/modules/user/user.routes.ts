import { getProfile } from "./user.controller";
import { createRouter } from "~/common/http/router";

export const userRoutes = createRouter();

userRoutes.get("/users", getProfile);
