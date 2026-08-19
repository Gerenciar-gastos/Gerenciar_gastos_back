import { Request, Response, NextFunction } from "express";
import { mapErrorToResponse, sendApiError } from "@/utils/errorResponse";

export type AppError = Error & {
    type: string;
};

export default function errorHandlingMiddleware(
    error: Error | AppError,
    req: Request,
    res: Response,
    next: NextFunction,
) {
    const mappedError = mapErrorToResponse(error);

    if (mappedError.code === "INTERNAL_ERROR") {
        console.log(error);
    }

    return sendApiError(
        res,
        mappedError.status,
        mappedError.code,
        mappedError.message,
        mappedError.details
    );
}
