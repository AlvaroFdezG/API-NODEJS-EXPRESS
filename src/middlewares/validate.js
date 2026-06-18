const validate = (schema, property) => {
    return (req, res, next) => {
        
        const { error, value } = schema.validate(req[property],{
            abortEarly: false,
            stripUnknown: true,
            convert: true
        });

        if (error) {
            const errores = error.details.map(detalle => detalle.message);
            return res.status(400).json({
                ok: false,
                message: errores[0],
                errors: errores 
            })
        }
        res[property] = value;
        next();
    }
}
module.exports = validate;