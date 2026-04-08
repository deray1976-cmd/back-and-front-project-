// ======================================================================
//                           i18n.js (MULTIIDIOMA)
// ======================================================================

// Idioma per defecte
const DEFAULT_LANG = "ca";

// Ruta correcta segons la nova estructura:
// Els HTML estan a /public/templates/
// Els JSON estan a /public/i18n/
// Per tant, des dels HTML la ruta és ../i18n
const I18N_PATH = "/i18n";

// Variable global accessible des de tots els JS
window.messages = {};

// ======================================================================
//                    CARREGAR IDIOMA DES DE JSON
// ======================================================================
async function loadLanguage(lang) {
    try {
        const response = await fetch(`${I18N_PATH}/messages_${lang}.json`);
        if (!response.ok) throw new Error("No s'ha pogut carregar l'idioma");
        window.messages = await response.json();
        localStorage.setItem("lang", lang);
        applyTranslations();
    } catch (err) {
        console.error("Error carregant idioma:", err);
    }
}

// ======================================================================
//                    APLICAR TRADUCCIONS AL DOM
// ======================================================================
function applyTranslations() {
    if (!window.messages) return;

    // Textos normals
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (window.messages[key]) {
            el.textContent = window.messages[key];
        }
    });

    // Placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (window.messages[key]) {
            el.placeholder = window.messages[key];
        }
    });

    // Títol de la pàgina (si existeix la clau)
    // Tradueix el títol si té data-i18n
    const titleEl = document.querySelector("title[data-i18n]");
    if (titleEl) {
        const key = titleEl.getAttribute("data-i18n");
        if (window.messages[key]) {
            document.title = window.messages[key];
        }
    }
}

// ======================================================================
//                    CANVI D’IDIOMA DES DEL SELECTOR
// ======================================================================
function setupLanguageSelector() {
    const selector = document.getElementById("langSelector");
    if (!selector) return;

    const savedLang = localStorage.getItem("lang") || DEFAULT_LANG;
    selector.value = savedLang;

    selector.addEventListener("change", () => {
        loadLanguage(selector.value);
    });
}

// ======================================================================
//                    INICIALITZACIÓ
// ======================================================================
document.addEventListener("DOMContentLoaded", () => {
    const lang = localStorage.getItem("lang") || DEFAULT_LANG;
    window.i18nReady = loadLanguage(lang);
    setupLanguageSelector();
});
