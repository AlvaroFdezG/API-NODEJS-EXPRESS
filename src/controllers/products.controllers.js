const productServices = require("./../services/products.services.js");

const list = (req, res) => {
    res.status(200).json({
        ok: true,
        data: productServices.list()
    })
}

const getProduct = (req, res) => {
    const id = req.params.id;
    res.status(200).json({
        ok: true,
        data: productServices.getProduct(id)
    })
}

const createProduct = (req, res) => {
    const data = req.body;
    let id = Math.max(...productServices.productsJson.map(product => product.id));
    id += 1;
    const newProduct = { id: id, ...data };

    res.status(200).json({
        ok: true,
        data: productServices.createProduct(newProduct)
    })
}

const updateProduct = (req, res) => {
    const id = req.params.id;
    const data = req.body;

    res.status(200).json({
        ok: true,
        data: productServices.updateProduct(id, data)
    })
}

const deleteProduct = (req, res) => {
    const id = req.params.id;
    res.status(200).json({
        ok: true,
        data: productServices.deleteProduct(id)
    })
}

module.exports = { list, getProduct, deleteProduct, createProduct, updateProduct }