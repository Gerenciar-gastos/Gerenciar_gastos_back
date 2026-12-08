import Joi from "joi";

export const CreatePersonSchema = Joi.object({
    name: Joi.string().trim().min(2).max(50).required().messages({
        "string.empty": "Informe o nome da pessoa.",
        "string.min": "O nome deve ter pelo menos 2 caracteres.",
        "string.max": "O nome deve ter no máximo 50 caracteres.",
    }),
    userId: Joi.number().integer().positive().optional().allow(null),
});

export const LinkPersonSchema = Joi.object({
    userId: Joi.number().integer().positive().allow(null).required().messages({
        "any.required": "Informe o usuário para vincular ou null para desvincular.",
    }),
});

export const LinkPendingUserSchema = Joi.object({
    personId: Joi.number().integer().positive().optional(),
    createAsNew: Joi.boolean().optional(),
}).xor("personId", "createAsNew").messages({
    "object.xor": "Informe personId para vincular a uma pessoa existente ou createAsNew para criar uma nova.",
});
