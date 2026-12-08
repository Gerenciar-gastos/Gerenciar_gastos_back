import { Router } from "express";
import { loginController } from "../controllers/userController/loginController";
import { registerController } from "@/controllers/userController/registerController";
import { validateBody } from "../middlewares/validationMiddlewere";
import { LoginSchema } from "../schemas/loginSchemas";
import { RegisterSchema } from "@/schemas/registerSchemas";

const UserRouter = Router();

UserRouter.post("/login", validateBody(LoginSchema), loginController.loginPost);
UserRouter.post("/register", validateBody(RegisterSchema), registerController.registerPost);

export { UserRouter };
