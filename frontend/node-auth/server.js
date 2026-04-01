// ─────────────────────────────────────────────
// 1) Imports i configuració inicial
// ─────────────────────────────────────────────
require("dotenv").config();
const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const path = require("path");

const app = express();

// Permetre JSON i CORS
app.use(express.json());
app.use(cors());

// ─────────────────────────────────────────────
// 2) Servir fitxers estàtics
// ─────────────────────────────────────────────
app.use(express.static(path.join(__dirname, "public")));

// ─────────────────────────────────────────────
// 3) Llegir variables del .env
// ─────────────────────────────────────────────
const PORT = process.env.NODE_PORT || 3000;
const ADMIN_USERNAME = process.env.ADMIN_USERNAME;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1h";

// ─────────────────────────────────────────────
// 4) Endpoint de login
// ─────────────────────────────────────────────
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "Falten camps" });
    }

    if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
        return res.status(401).json({ message: "Credencials incorrectes" });
    }

    const token = jwt.sign(
        { sub: username, role: "ADMIN" },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
    );

    res.json({ token });
});

// ─────────────────────────────────────────────
// 5) Endpoint de prova
// ─────────────────────────────────────────────
app.get("/", (req, res) => {
    res.send("Servidor d'autenticació Node.js operatiu");
});

// ─────────────────────────────────────────────
// 6) Iniciar servidor
// ─────────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`Servidor Node.js d'autenticació en marxa al port ${PORT}`);
});
