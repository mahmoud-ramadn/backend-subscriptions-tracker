import { Router } from "express";
import { getUser, getUsers } from "../controllers/user.controller.js";
import authorize from "../middlewares/auth.middleware.js";
const userRouter = Router();

userRouter.get("/",authorize,getUsers);

userRouter.get("/:id",authorize,getUser);

userRouter.post("/", (req, res) => {
  console.log(req.body);
  req.body = {};
  res.send({ title: `create user ${req.body.name}` });
});
userRouter.put("/:id", (req, res) => {
  res.send({ title: `update user ${req.params.id}` });
});
userRouter.delete("/:id", (req, res) => {
  res.send({ title: `delete user ${req.params.id}` });
});

export default userRouter;
