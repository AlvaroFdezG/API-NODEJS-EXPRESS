const fs = require("fs");
const archivo = require("./productosjson.json");
const { json } = require("stream/consumers");

const savetoJson = (archivo) => {
    fs.writeFileSync("./src/json/productosjson.json",
        JSON.stringify(archivo, null, 2),
        { encoding: "utf-8" }
    )
}

module.exports = savetoJson