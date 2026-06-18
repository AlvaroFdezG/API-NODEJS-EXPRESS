const { savetoJson } = require("../json/guardar");
const usersJson = require("./../json/usersjson.json");

const list = () => {
    return usersJson;
}

const getUser = (id) => {
    const user = usersJson.find(user => user.id === parseInt(id));
    if (user === -1) {
        return null;
    }
    return user;
}

const createUser = (newUser) => {
    usersJson.push(newUser);
    savetoJson(usersJson);
    return newUser;
}

const deleteUser = (id) => {
    const pos = usersJson.findIndex(user => user.id === parseInt(id));
    if (pos == -1) {
        return null;
    }

    usersJson.splice(pos, 1);
    savetoJson(usersJson);
    return true;
}

const updateUser = (id, data) => {
    const pos = usersJson.findIndex(user => user.id === parseInt(id));
    
    if (pos === -1) {
        return null;
    }

    const updatedUser = {...usersJson[pos] , ...data , id: usersJson[pos].id};
    usersJson[pos] = updatedUser;
    savetoJson(usersJson);

    return usersJson[pos];
}

module.exports = { list, getUser, deleteUser, createUser, updateUser }