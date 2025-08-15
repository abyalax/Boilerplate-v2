import { ErrorZodValidation } from "./common/middleware/zod.middleware";
import { handlerException } from "./common/middleware/handler.middleware";
import { prisma } from "./common/infrastructure/database/prisma";
import { logRequest } from "./common/middleware/log.middleware";
import type { User } from "generated";
import type { CorsOptions } from "cors";
import { configDotenv } from "dotenv";
import { routes } from "./routes";
import express from "express";
import cors from "cors";

declare module "express" {
  interface Request {
    user?: User;
  }
}

configDotenv();
prisma.$connect();

const corsOption: CorsOptions = {
  origin: process.env.CORS_ORIGIN,
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
};

const app = express();

app.use(cors(corsOption));
app.use(express.json());
app.use(logRequest);

app.use("/api", routes);

app.use(handlerException);
app.use(ErrorZodValidation);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`⚡[express]: Application running in http://localhost:${PORT}!`);
});
