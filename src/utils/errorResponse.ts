import { Response } from "express";
import httpStatus from "http-status";

export type ApiErrorBody = {
    message: string;
    code: string;
    details?: string;
};

export const ERROR_CODES = {
    NOT_FOUND: "NOT_FOUND",
    INVALID_CREDENTIALS: "INVALID_CREDENTIALS",
    INVALID_DATA: "INVALID_DATA",
    UNAUTHORIZED: "UNAUTHORIZED",
    CONFLICT: "CONFLICT",
    INVALID_ID: "INVALID_ID",
    INTERNAL_ERROR: "INTERNAL_ERROR",
} as const;

export function sendApiError(res: Response, status: number, code: string, message: string, details?: string) {
    const body: ApiErrorBody = { message, code };

    if (details) {
        body.details = details;
    }

    return res.status(status).json(body);
}

export function mapErrorToResponse(error: Error): { status: number; code: string; message: string; details?: string } {
    switch (error.name) {
        case "NotFoundError":
            return {
                status: httpStatus.NOT_FOUND,
                code: ERROR_CODES.NOT_FOUND,
                message: error.message,
            };
        case "NotFound":
            return {
                status: httpStatus.NOT_FOUND,
                code: ERROR_CODES.NOT_FOUND,
                message: "Recurso não encontrado.",
            };
        case "Conflict":
            return {
                status: httpStatus.CONFLICT,
                code: ERROR_CODES.CONFLICT,
                message: "Conflito ao processar a requisição.",
            };
        case "IdNotValidError":
            return {
                status: httpStatus.BAD_REQUEST,
                code: ERROR_CODES.INVALID_ID,
                message: error.message,
            };
        case "InvalidCredentialsError":
            return {
                status: httpStatus.BAD_REQUEST,
                code: ERROR_CODES.INVALID_CREDENTIALS,
                message: error.message,
            };
        case "UnauthorizedError":
            return {
                status: httpStatus.UNAUTHORIZED,
                code: ERROR_CODES.UNAUTHORIZED,
                message: error.message,
            };
        case "InvalidDataError":
            return {
                status: httpStatus.BAD_REQUEST,
                code: ERROR_CODES.INVALID_DATA,
                message: error.message.replace(/^Invalid data:\s*/, "") || "Dados inválidos.",
            };
        case "Errorwhenuploading":
            return {
                status: httpStatus.BAD_REQUEST,
                code: ERROR_CODES.INVALID_DATA,
                message: error.message,
            };
        default:
            return {
                status: httpStatus.INTERNAL_SERVER_ERROR,
                code: ERROR_CODES.INTERNAL_ERROR,
                message: "Erro interno do servidor.",
            };
    }
}
