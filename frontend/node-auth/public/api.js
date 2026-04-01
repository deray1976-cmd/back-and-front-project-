// ─────────────────────────────────────────────
// CONFIGURACIÓ
// ─────────────────────────────────────────────

// URL del backend Spring Boot
const SPRING_API_BASE_URL = "http://localhost:8080";

// ─────────────────────────────────────────────
// FUNCIÓ PRINCIPAL: apiFetch
// ─────────────────────────────────────────────
//
// Aquesta funció:
//  - Llegeix el token del localStorage
//  - Afegeix el header Authorization
//  - Fa la crida a Spring Boot
//  - Gestiona errors de manera uniforme
//
// Ús:
//   apiFetch("/clients")
//   apiFetch("/clients/5", { method: "DELETE" })
//
// ─────────────────────────────────────────────

async function apiFetch(endpoint, options = {}) {
    const token = localStorage.getItem("authToken");

    if (!token) {
        console.error("No hi ha token. Redirigint al login.");
        window.location.href = "http://localhost:3000/login.html";
        return;
    }

    const headers = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
        ...(options.headers || {})
    };

    const response = await fetch(`${SPRING_API_BASE_URL}${endpoint}`, {
        ...options,
        headers
    });

    // Si el token és invàlid o caducat → redirigir al login
    if (response.status === 401) {
        console.warn("Token invàlid o caducat. Redirigint al login.");
        localStorage.removeItem("authToken");
        window.location.href = "http://localhost:3000/login.html";
        return;
    }

    // Si la resposta no és JSON, retornar tal qual
    const contentType = response.headers.get("Content-Type") || "";
    if (!contentType.includes("application/json")) {
        return response;
    }

    return response.json();
}

// ─────────────────────────────────────────────
// FUNCIÓ OPCIONAL: logout
// ─────────────────────────────────────────────

function logout() {
    localStorage.removeItem("authToken");
    window.location.href = "http://localhost:3000/login.html";
}
