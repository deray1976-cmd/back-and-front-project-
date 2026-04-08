// ─────────────────────────────────────────────
// 1) Imports i configuració inicial
// ─────────────────────────────────────────────
require('dotenv').config({
  path: process.env.NODE_ENV === 'docker' ? '.env.docker' : '.env.local'
});
const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const path = require("path");

const app = express();

// Permetre JSON i CORS només des del frontend
app.use(express.json());
app.use(cors({
    origin: "http://localhost:3000"
}));

// ─────────────────────────────────────────────
// 2) Servir primer les plantilles (IMPORTANT)
// ─────────────────────────────────────────────
app.use('/templates', express.static(path.join(__dirname, 'public/templates')));
app.use('/js', express.static(path.join(__dirname, 'public/js')));
app.use('/css', express.static(path.join(__dirname, 'public/css')));
app.use('/i18n', express.static(path.join(__dirname, 'public/i18n')));

// ─────────────────────────────────────────────
// 3) Servir la resta de fitxers estàtics
// ─────────────────────────────────────────────
app.use(express.static(path.join(__dirname, "public")));

// ─────────────────────────────────────────────
// 4) Llegir variables del .env
// ─────────────────────────────────────────────
const PORT = process.env.NODE_PORT || 3000;
const ADMIN_USERNAME = process.env.ADMIN_USERNAME;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1h";

// ─────────────────────────────────────────────
// 5) Endpoint de login
// ─────────────────────────────────────────────
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "Champs manquants" });
    }

    if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
        return res.status(401).json({ message: "Identifiants incorrects" });
    }

    const token = jwt.sign(
        { sub: username, role: "ADMIN" },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
    );

    res.json({ token });
});

// ─────────────────────────────────────────────
// 6) Redirigir "/" cap al login
// ─────────────────────────────────────────────
app.get("/", (req, res) => {
    res.redirect("/templates/login.html");
});

// ─────────────────────────────────────────────
// 7) Iniciar servidor
// ─────────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`Serveur Node.js d'authentification actif sur le port ${PORT}`);
});
