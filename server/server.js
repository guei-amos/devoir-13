import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();


// ======================
// Corriger __dirname
// ======================

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// ======================
// Middlewares
// ======================

app.use(cors());
app.use(express.json());


// ======================
// Connexion MongoDB
// ======================

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB connecté");
})
.catch((err) => {
    console.log(err);
});


// ======================
// Route API test
// ======================

app.get('/api', (req, res) => {
    res.json({
        message: "Backend MERN fonctionne correctement"
    });
});


// ======================
// Servir React build
// ======================

app.use(express.static(path.join(__dirname, 'public')));

app.use("/api/users", userRoutes);

app.get("/api", (req, res) => {
    res.json({
        message: "Backend MERN fonctionne correctement"
    });
});


// ======================
// Lancer serveur
// ======================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Serveur lancé sur le port ${PORT}`);
});