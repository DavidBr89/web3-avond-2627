// Express applicatie aan te maken

// const express = require("express");
// module.exports = express;

import express from "express";
import eventsRouter from "./features/events/events.routes.ts";
import authRouter from "./features/auth/auth.routes.ts";
import { requestLoggerMiddleware } from "./middlewares/request-logger.ts";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

// Middleware dat er voor zorgt dat we JSON binnen kunnen krijgen via ons request
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
// app.use(requestLoggerMiddleware);

// app.get("/", (_request, response) => {
//   response.status(200).json({ firstName: "John" });
// });

app.use("/auth", authRouter);
app.use("/events", eventsRouter);

export default app;
