import { Router } from "express";
import { validate } from "../../middleware/validate.js";
import authController from "./auth.controller.js";
import { loginSchema } from "./validators/login.validator.js";
import { registerSchema } from "./validators/register.validator.js";

const authRouter = Router();

authRouter.post("/register", validate(registerSchema), authController.register);
authRouter.post("/login", validate(loginSchema), authController.login);
authRouter.post("/refresh", authController.refresh);
authRouter.post("/logout", authController.logout);
authRouter.post("/logout-all", authController.logoutAllDevices);

export default authRouter;
