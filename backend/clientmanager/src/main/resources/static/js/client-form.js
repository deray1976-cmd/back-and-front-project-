//=======================================================================*
//                  client-form.js (COORDINACIÓ HTML + JS)
//=======================================================================*

document.addEventListener("DOMContentLoaded", async () => {

    const BASE_URL = "http://localhost:8080";

    // Carregar missatges d'i18n
    let messages = {};
    try {
        const response = await fetch(`${BASE_URL}/clients/messages`);
        messages = await response.json();
    } catch (error) {
        console.error('Error carregant missatges:', error);
        // Fallback als missatges en català
        messages = {
            "validation.name_email_required": "Nom i email són obligatoris",
            "validation.at_least_one_address": "Ha de haver-hi almenys una adreça amb carrer i ciutat.",
            "success.client_created": "Client creat correctament!",
            "error.client_create": "Error al crear client"
        };
    }

    const form = document.getElementById("clientForm");
    const addAddressBtn = document.getElementById("addAddressBtn");
    const resetBtn = document.getElementById("resetFormBtn");
    const closeBtn = document.getElementById("closeFormBtn");
    const container = document.getElementById("addresses-container");

    // Comptador que es sincronitza amb els IDs existents
    let addressCounter = 2; // El primer bloque (street1, city1) ja està en l'HTML, el següent serà 2

    // ============================
    // FUNCIONS AUXILIARS
    // ============================
    function createAddressBlock(street = "", city = "") {
        const idSuffix = addressCounter++;
        const div = document.createElement("div");
        div.className = "address-block";

        div.innerHTML = `
            <div class="form-row">
                <label for="street${idSuffix}">Carrer</label>
                <input type="text" id="street${idSuffix}" class="street" value="${street}" required>
            </div>

            <div class="form-row">
                <label for="city${idSuffix}">Ciutat</label>
                <input type="text" id="city${idSuffix}" class="city" value="${city}" required>
            </div>

            <div class="address-actions">
                <button type="button" class="remove-address-btn btn" disabled>Eliminar</button>
            </div>
        `;
        return div;
    }

    function ensureAtLeastOneAddress() {
        if (container.querySelectorAll(".address-block").length === 0) {
            container.appendChild(createAddressBlock());
        }
    }

    // ============================
    // INICIALITZAR COMPTADOR AMB ADREÇA QUE JA EXISTEIX EN HTML
    // ============================
    // L'HTML ja té un bloque amb street1, city1, així que no creem cap més al iniciar
    // Solo ens assegurem que hi ha almenys una
    ensureAtLeastOneAddress();

    // ============================
    // AFEGIR ADREÇA
    // ============================
    addAddressBtn.addEventListener("click", () => {
        container.appendChild(createAddressBlock());
    });

    // ============================
    // ELIMINAR ADREÇA (delegació)
    // ============================
    container.addEventListener("click", (e) => {
        if (e.target.classList.contains("remove-address-btn")) {
            const total = container.querySelectorAll(".address-block").length;
            if (total > 1) {
                e.target.closest(".address-block").remove();
            } else {
                alert("Ha de quedar almenys una adreça.");
            }
        }
    });

    // ============================
    // RESET FORMULARI
    // ============================
    resetBtn.addEventListener("click", () => {
        if (confirm("Segur que vols reiniciar el formulari?")) {
            form.reset();
            // Mantenim el primer bloque que ja existeix en el HTML
            // Nomes eliminem els que ha afegit l'usuari (a partir del 2)
            const blocks = container.querySelectorAll(".address-block");
            if (blocks.length > 1) {
                // Eliminem tots els blocs excepte el primer
                for (let i = 1; i < blocks.length; i++) {
                    blocks[i].remove();
                }
            }
            addressCounter = 2; // Reinicialitzem el comptador
        }
    });

    // ============================
    // TANCAR FORMULARI
    // ============================
    closeBtn.addEventListener("click", () => {
        if (confirm("Segur que vols tancar la finestra?")) {
            window.close();
        }
    });

    // ============================
    // ENVIAR FORMULARI
    // ============================
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const client = {
            name: document.getElementById("name").value.trim(),
            surname: document.getElementById("surname").value.trim(),
            edat: parseInt(document.getElementById("edat").value) || null,
            dni: document.getElementById("dni").value.trim(),
            email: document.getElementById("email").value.trim(),
            addresses: []
        };

        if (!client.name || !client.email) {
            alert(messages["validation.name_email_required"]);
            return;
        }

        document.querySelectorAll(".address-block").forEach(block => {
            const street = block.querySelector(".street").value.trim();
            const city = block.querySelector(".city").value.trim();
            if (street && city) {
                client.addresses.push({ street, city });
            }
        });

        // Si per algun motiu no hi ha cap adreça amb dades
        if (client.addresses.length === 0) {
            alert(messages["validation.at_least_one_address"]);
            return;
        }

        try {
            const res = await fetch(`${BASE_URL}/clients`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(client)
            });

            if (!res.ok) {
                // Intentar parsejar l'error del servidor
                let errorMessage = messages["error.client_create"];
                try {
                    const errorData = await res.json();
                    console.log('Error data:', errorData); // per a debugging
                    
                    // Si hi ha un objecte errors (Map from backend)
                    if (errorData.errors && typeof errorData.errors === 'object' && !Array.isArray(errorData.errors)) {
                        // Convertir el Map a array de strings
                        const fieldErrors = Object.entries(errorData.errors)
                            .map(([field, message]) => `${field}: ${message}`)
                            .join('\n');
                        if (fieldErrors) {
                            errorMessage = `Errors de validació:\n${fieldErrors}`;
                        } else if (errorData.message) {
                            errorMessage = errorData.message;
                        }
                    } else if (errorData.errors && Array.isArray(errorData.errors) && errorData.errors.length > 0) {
                        // Si és un array (alternativa: si algun altre format l'utilitza)
                        const fieldErrors = errorData.errors
                            .map(err => `${err.field}: ${err.message}`)
                            .join('\n');
                        errorMessage = `Errors de validació:\n${fieldErrors}`;
                    } else if (errorData.message) {
                        // Si només hi ha un missatge genèric
                        errorMessage = errorData.message;
                    }
                } catch (parseError) {
                    // Si no es pot parsejar, usar missatge genèric
                    console.error('Error parsejant resposta d\'error:', parseError);
                }
                throw new Error(errorMessage);
            }

            await res.json();
            alert(messages["success.client_created"]);
            form.reset();
            // Mantenim el primer bloque que ja existeix en el HTML
            const blocks = container.querySelectorAll(".address-block");
            if (blocks.length > 1) {
                // Eliminem tots els blocs excepte el primer
                for (let i = 1; i < blocks.length; i++) {
                    blocks[i].remove();
                }
            }
            addressCounter = 2; // Reinicialitzem el comptador

        } catch (err) {
            console.error(err);
            alert(err.message);
        }
    });

});