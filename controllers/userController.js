"use strict";
const model = require('../models/userModel');
async function fetchAllUsers(req, res) {
    try {
        const users = await model.getAllUsers();
        res.json(users);
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
}

async function fetchUserById(req, res) {
    const id = req.params.id;
    if (id) {
        try {
            const user = await model.getOneUserById(id);
            res.json(user);
        } catch (err) {
            console.error(err);
            res.status(500).send("Server error");
        }
    } else {
        res.status(400).send("Missing ID")
    }
}

async function removeUser(req, res) {
    const id = req.params.id;
    if (id) {
        try {
            const deletedCount = await model.deleteUser(id);
            if (deletedCount > 0) {
                res.send(`User with id ${id} deleted successfully`);
            } else {
                res.status(404).send("User Not Found.");
            }
        } catch (err) {
            console.error(err);
            res.status(500).send("Server error");
        }
    } else {
        res.status(400).send("Missing required user ID param")
    }
}

async function createUser(req, res) {
    const { name, email, password, preferences} = req.body;
    if (name && email && password && preferences) {
        try {
            const newUser = await model.addUser(name, email, password, preferences);
            res.status(201).json(newUser);
        } catch (err) {
            console.error(err);
            res.status(500).send("Server Error")
        }

    } else {
        res.status(400).send("Missing Required User Fields!");

    }
}

async function loginUser(req, res) {
    const { email, password } = req.body;
    try {
        const user = await model.verifyUser(email, password);
        if (user) {
            res.json({ message: "Logged in successfully", user });
        } else {
            res.status(401).send("Invalid Email or Password");
        }

    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");

    }


}

async function logoutUser(req, res) {
    res.json({message: "Logged out successfully"})


}


module.exports = {
    fetchAllUsers,
    fetchUserById,
    removeUser,
    createUser,
    loginUser,
    logoutUser
};