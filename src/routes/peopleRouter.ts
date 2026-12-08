import { peopleController } from "@/controllers/peopleController";
import { authenticateToken } from "@/middlewares/authenticationTokenMiddleware";
import { requireAdmin } from "@/middlewares/requireAdminMiddleware";
import { validateBody } from "@/middlewares/validationMiddlewere";
import {
    CreatePersonSchema,
    LinkPendingUserSchema,
    LinkPersonSchema,
} from "@/schemas/peopleSchemas";
import { Router } from "express";

const peopleRouter = Router();

peopleRouter
    .get("/", authenticateToken, peopleController.listPeople)
    .get("/pending-users", authenticateToken, requireAdmin, peopleController.listPendingUsers)
    .post("/", authenticateToken, requireAdmin, validateBody(CreatePersonSchema), peopleController.createPerson)
    .post(
        "/pending-users/:userId/dismiss",
        authenticateToken,
        requireAdmin,
        peopleController.dismissPendingUser
    )
    .post(
        "/pending-users/:userId/link",
        authenticateToken,
        requireAdmin,
        validateBody(LinkPendingUserSchema),
        peopleController.linkPendingUser
    )
    .patch("/:id/link", authenticateToken, requireAdmin, validateBody(LinkPersonSchema), peopleController.linkPerson);

export { peopleRouter };
