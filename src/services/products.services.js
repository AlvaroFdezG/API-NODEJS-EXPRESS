const productsJson = require("./../json/productosjson.json");
const savetoJson = require("./../json/guardarProduct.js");

const list = () => {
    return productsJson;
}

const getProduct = (id) => {
    const product = productsJson.find((product) => product.id === parseInt(id));
    if (!product) {
        return null
    }
    return product;
}

const createProduct = (newProduct) => {
    productsJson.push(newProduct);
    savetoJson(productsJson);
    return newProduct;
}

const updateProduct = (id, data) => {
    const pos = productsJson.findIndex(product => product.id === parseInt(id));
    if (pos == -1) {
        return null;
    }
    const updated = { ...productsJson[pos], ...data, id: parseInt(id) }
    productsJson[pos] = updated;
    savetoJson(productsJson);
    return updated;
}

const deleteProduct = (id) => {
    const pos = productsJson.findIndex((product) => product.id === parseInt(id));
    if (pos == -1) {
        return null
    }
    productsJson.splice(pos, 1);
    savetoJson(productsJson);
    return true;
}

module.exports = { productsJson, list, getProduct, deleteProduct, createProduct, updateProduct }