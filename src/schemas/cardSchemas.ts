import Joi from "joi";

export const CreateCardSchema = Joi.object({
    name: Joi.string().min(3).max(50).required().messages({
        "string.empty": "O nome do cartão não pode estar vazio.",
        "string.min": "O nome do cartão deve ter pelo menos 3 caracteres.",
        "string.max": "O nome do cartão deve ter no máximo 50 caracteres.",
        "any.required": "O nome do cartão é obrigatório.",
    }),
    monthId: Joi.number().integer().required().messages({
        "number.base": "O campo monthId deve ser um número.",
        "number.integer": "O campo monthId deve ser um número inteiro.",
        "any.required": "O campo monthId é obrigatório.",
    }),
});
