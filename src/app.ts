import cookieParser from "cookie-parser";
import cors from "cors";
import express, { Application, Request, Response } from "express";
import globalErrorHandler from "./app/middlewares/globalErrorHandler";
import notFound from "./app/middlewares/noteFound";

const app: Application = express();

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: ["http://localhost: 3000"], //frontend url link
    credentials: true,
  }),
);

app.get("/", (_req: Request, res: Response) => {
  res.send("Server is runnig");
});

//NOTE: HERE GOLOBAL ERROR HANDLER
//NOTE: HERE ROUTE SETUP: /api/.. route mouts
//Note: error hangler setup step by step count add -->
app.use(globalErrorHandler);
app.use(notFound);

export default app;
