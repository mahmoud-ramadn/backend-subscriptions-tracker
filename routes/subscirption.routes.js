import { Router } from "express";
import { createSubscription,getSubscriptions, getUserSubscription } from "../controllers/subscription.controller.js";
import authorize from "../middlewares/auth.middleware.js";

const subscriptionRouter = Router();

subscriptionRouter.get("/", authorize,getSubscriptions);
subscriptionRouter.get("/:id", (req, res) => {
  res.send({ title: "get subscription by id" });
});
subscriptionRouter.post("/", authorize,createSubscription);
subscriptionRouter.put("/:id", (req, res) => {
  res.send({ title: "update subscription" });
});
subscriptionRouter.delete("/:id", (req, res) => {
  res.send({ title: "delete subscription" });
});
subscriptionRouter.get("/user/:id",authorize,getUserSubscription);
subscriptionRouter.put("/:id/cancel", (req, res) => {
  res.send({ title: "update subscription status to cancelled" });
});

subscriptionRouter.put("/upcoming-renewals", (req, res) => {
  res.send({ title: "get upcoming renewals" });
});

export default subscriptionRouter;
