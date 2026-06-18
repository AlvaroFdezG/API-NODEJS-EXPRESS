const Joi = require("joi");

const idParamSchema = Joi.object({
    id: Joi.number().positive().required().integer().messages({
        "number.base": "El id debe ser un número",
        "number.integer": "El número debe ser entero",
        "number.positive": "El número debe ser positivo",
        "any.required": "El campo es obligatorio"
    })
});

const userBodySchema = Joi.object({
    nombre: Joi.string().trim().min(2).max(50).required().messages({
        "string.base": "El nombre debe ser un texto",
        "string.min": "El nombre debe tener al menos 2 caracteres",
        "string.max": "El nombre no puede superar los 50 caracteres",
        "any.required": "El nombre es obligatorio",
    })
})

module.exports = { idParamSchema, userBodySchema }