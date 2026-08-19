import { CardController } from "@/controllers/cardController";
import { authenticateToken } from "@/middlewares/authenticationTokenMiddleware";
import { validateBody } from "@/middlewares/validationMiddlewere";
import { CreateCardSchema } from "@/schemas/cardSchemas";
import { Router } from "express";


const cardRouter = Router();

cardRouter
    .post("/", authenticateToken, validateBody(CreateCardSchema), CardController.cardPost)
    .delete("/:id", authenticateToken, CardController.cardDelete);

export { cardRouter };
