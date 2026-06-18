const usersServices = require("./../services/users.services.js");
const usersJson = require("./../json/usersjson.json");

const list = (req, res) => {
    res.status(200).json({
        status: "ok",
        data: usersServices.list()
    })
}

const getUser = (req, res) => {
    const id = req.params.id;
    const user = usersServices.getUser(id)
    if (!user) {
        return res.status(404).json({
            status: "error",
            message: "No se ha encontrado al usuario",
        })
    }

    res.status(200).json({
        status: "ok",
        data: user
    })
}

const createUser = (req, res) => {
    const data = req.body;

    let maxId = Math.max(...usersJson.map(user => user.id));
    maxId += 1;
    const newUser = { ...data , id: maxId};

    res.status(200).json({
        status: "ok",
        data: usersServices.createUser(newUser)
    })
}

const updateUser = (req, res) => {
    const id = req.params.id;
    const data = req.body;
    const updatedUser = usersServices.updateUser(id, data);

    if (!updatedUser) {
        return res.status(404).json({
            status: "error",
            message: "No se ha encontrado al usuario",
        })
    }

    res.status(200).json({
        status: "ok",
        data: updatedUser
    })
}

const deleteUser = (req, res) => {
    const id = req.params.id;
    const deletedUser = usersServices.deleteUser(id);

    if (!deletedUser) {
        return res.status(404).json({
            status: "error",
            message: "No se ha encontrado usuario con esa id"
        })
    }
    res.status(200).json({
        status: "ok",
        message: "Usuario con id: " + id + " eliminado"
    })
}

module.exports = { list, getUser, deleteUser, createUser, updateUser }
