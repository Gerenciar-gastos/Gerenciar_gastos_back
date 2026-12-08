import { CardController } from "@/controllers/cardController";
import { authenticateToken } from "@/middlewares/authenticationTokenMiddleware";
import { requireAdmin } from "@/middlewares/requireAdminMiddleware";
import { validateBody } from "@/middlewares/validationMiddlewere";
import { CreateCardSchema } from "@/schemas/cardSchemas";
import { Router } from "express";

const cardRouter = Router();

cardRouter
    .post("/", authenticateToken, requireAdmin, validateBody(CreateCardSchema), CardController.cardPost)
    .delete("/:id", authenticateToken, requireAdmin, CardController.cardDelete);

export { cardRouter };
