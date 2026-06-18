const Joi = require("joi");

const productParamsSchema = Joi.object({
    id: Joi.number().integer().positive().required().messages({
        "number.base": "El ID tiene que ser un número",
        "number.integer": "El número debe ser entero",
        "number.positive": "El número debe ser positivo",
        "any.required": "El ID es un campo obligatorio"
    })
})

const productBodySchema = Joi.object({
    nombre: Joi.string().min(1).max(50).required().messages({
        "string.base": "El nombre tiene que ser un string",
        "string.min": "Mínimo una letra",
        "string.max": "Máximo 50 letras",
        "any.required": "El nombre es un campo obligatorio"
    }),
    unidades: Joi.number().integer().positive().required().messages({
        "number.base": "Las unidades tienen que ser un número",
        "number.integer": "El número debe ser entero",
        "number.positive": "El número debe ser positivo",
        "any.required": "Las unidades es un campo obligatorio"
    }),
    precio: Joi.number().positive().required().messages({
        "number.base": "El precio tiene que ser un número",
        "number.positive": "El número debe ser positivo",
        "any.required": "El precio es un campo obligatorio"
    })
})

module.exports = { productParamsSchema, productBodySchema };