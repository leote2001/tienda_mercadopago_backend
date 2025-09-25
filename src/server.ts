import express, { Express } from "express";
import cors from "cors";
import { errorHandler } from "./middlewares/errorHandler";
import { router } from "./routes/mp.router";
import path from "path";
export const app: Express = express();

app.use(express.json());
app.use(cors());
app.use("/checkout", router);
app.use(errorHandler);