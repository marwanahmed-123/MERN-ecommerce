import cors from "cors";
import express from "express";
import { errorHandler } from "./middleware/error-handler.js";
import authRouter from "./modules/auth/auth.routes.js";

const app = express();

app.use(
  cors({
    origin: ["http://localhost:3000"],
    credentials: true,
  }),
);

app.use(express.json());
app.use("/api/v1/auth", authRouter);
app.use(errorHandler);

export default app;
