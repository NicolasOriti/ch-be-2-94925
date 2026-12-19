import express from "express";
import cookieParser from "cookie-parser";
import passport from "passport";
import "./config/passport.config.js";
import healthRouter from "./routes/health.router.js";
import eventsRouter from "./routes/events.router.js";
import sessionsRouter from "./routes/sessions.router.js";
import sessionsStatelessRouter from "./routes/sessions-stateless.router.js";
import ticketsRouter from "./routes/tickets.router.js";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());

app.use("/api/health", healthRouter);
app.use("/api/events", eventsRouter);
app.use("/api/tickets", ticketsRouter);

app.use("/api/sessions", sessionsRouter);
app.use("/api/sessions-stateless", sessionsStatelessRouter);

export default app;
