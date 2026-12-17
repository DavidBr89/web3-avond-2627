// const express = require("express");

import express from "express";
import cors from "cors";
import eventsRouter from "./features/events/event.routes.ts";
import registrationRouter from "./features/registrations/registration.routes.ts";
import authRouter from "./features/auth/auth.routes.ts";
import cookieParser from "cookie-parser";
import helmet from "helmet";

const app = express();

// Code

// app.get("/", (request, response) => {
//   response.sendStatus(204);
// });

app.use(express.json());
app.use(cookieParser());
app.use(helmet());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use("/auth", authRouter);
app.use("/api/events", eventsRouter);
app.use("/api/registrations", registrationRouter);

export default app;

// module.exports = app;
