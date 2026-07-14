import express from "express";
import {
  getMe,
  getUsers,
  loginUser,
  logoutUser,
  signUpUser,
} from "../controllers/user.controller.js";
import { isAdmin, verifyToken } from "../middlewares/auth.middleware.js";

const userRoutes = express.Router();

userRoutes.route("/sign-up").post(signUpUser);
userRoutes.route("/login").post(loginUser);
userRoutes.route("/logout").post(logoutUser);
userRoutes.route("/getme").get(verifyToken, getMe);
userRoutes.route("/").get(verifyToken,isAdmin, getUsers);

export default userRoutes;
