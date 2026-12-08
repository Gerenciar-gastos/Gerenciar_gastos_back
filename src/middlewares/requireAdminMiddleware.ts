import { NextFunction, Response } from "express";
import prisma from "@/database/database";
import { unauthorizedType } from "@/erros/unauthorizedRrror";
import { AuthenticatedRequest } from "./authenticationTokenMiddleware";

export async function requireAdmin(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  const user = await prisma.users.findUnique({
    where: { id: req.userId },
    select: { isAdmin: true },
  });

  if (!user?.isAdmin) {
    throw unauthorizedType("Apenas administradores podem realizar esta ação.");
  }

  next();
}
