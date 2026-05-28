import express from "express";
import User from "../models/User.js";

const router = express.Router();


// ======================
// Ajouter utilisateur
// ======================

router.post("/add", async (req, res) => {

    try {

        const newUser = new User({
            name: req.body.name,
            email: req.body.email
        });

        const savedUser = await newUser.save();

        res.status(201).json(savedUser);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});


// ======================
// Lire utilisateurs
// ======================

router.get("/", async (req, res) => {

    try {

        const users = await User.find();

        res.status(200).json(users);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});

export default router;