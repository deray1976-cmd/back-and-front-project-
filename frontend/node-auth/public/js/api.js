// ─────────────────────────────────────────────
// CONFIGURACIÓ
// ─────────────────────────────────────────────

// URL del backend Spring Boot
const SPRING_API_BASE_URL = "http://localhost:8080";

// Ruta correcta al login (ara dins templates/)
const LOGIN_PAGE = "../templates/login.html";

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
        console.error("Pas de token. Redirection vers la page de connexion.");
        window.location.href = LOGIN_PAGE;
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

    // Token invàlid o caducat → redirigir al login
    if (response.status === 401) {
        console.warn("Token invalide ou expiré. Redirection vers la page de connexion.");
        localStorage.removeItem("authToken");
        window.location.href = LOGIN_PAGE;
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
    window.location.href = LOGIN_PAGE;
}
