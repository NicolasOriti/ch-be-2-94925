import { Router } from "express";
import { passportAuth } from "../middlewares/passport.middleware.js";
import { TicketsController } from "../controllers/tickets.controller.js";

const router = Router();

router.get(
  "/my-tickets",
  passportAuth("current"),
  TicketsController.getMyTickets,
);
router.patch("/:tid/cancel", passportAuth("current"), TicketsController.cancel);

export default router;
