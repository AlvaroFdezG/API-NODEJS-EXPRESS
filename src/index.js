const express = require("express");
const app = express();
const router = require("./routes/v1/index.js");

app.use(express.json());

app.use("/v1/api",router);

const PORT = 3000;
app.listen(PORT,() => {
    console.log("Escuchando desde el puerto "+PORT)
})