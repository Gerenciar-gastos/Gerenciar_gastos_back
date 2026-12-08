import Joi from "joi";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;

export const LoginSchema = Joi.object({
  mode: Joi.string()
    .trim()
    .required()
    .custom((value, helpers) => {
      if (emailRegex.test(value) || cpfRegex.test(value)) {
        return value;
      }

      return helpers.error("any.invalid");
    })
    .messages({
      "string.empty": "Informe o e-mail ou CPF.",
      "any.required": "Informe o e-mail ou CPF.",
      "any.invalid":
        "Informe um e-mail válido ou CPF no formato 000.000.000-00.",
    }),
  password: Joi.string().required().messages({
    "string.empty": "Informe a senha.",
    "any.required": "Informe a senha.",
  }),
});
