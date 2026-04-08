//=======================================================================*
//                  client-form.js (VERSIÓ REVISADA AMB JWT + i18n)
//=======================================================================*

document.addEventListener("DOMContentLoaded", () => {

    // Missatges carregats per i18n.js 
    const messages = window.messages || {};

    const form = document.getElementById("clientForm");
    const addAddressBtn = document.getElementById("addAddressBtn");
    const resetBtn = document.getElementById("resetFormBtn");
    const closeBtn = document.getElementById("closeFormBtn");
    const container = document.getElementById("addresses-container");

    let addressCounter = 2; // street1/city1 ja existeixen

    // ============================
    // FUNCIONS AUXILIARS
    // ============================
    function createAddressBlock(street = "", city = "") {
        const idSuffix = addressCounter++;
        const div = document.createElement("div");
        div.className = "address-block";

        div.innerHTML = `
            <div class="form-row">
                <label for="street${idSuffix}" data-i18n="client.address">
                    ${messages["client.address"] || "Adreça"}
                </label>
                <input type="text" id="street${idSuffix}" class="street" value="${street}" required>
            </div>

            <div class="form-row">
                <label for="city${idSuffix}" data-i18n="client.city">
                    ${messages["client.city"] || "Ciutat"}
                </label>
                <input type="text" id="city${idSuffix}" class="city" value="${city}" required>
            </div>

            <div class="address-actions">
                <button type="button" class="remove-address-btn btn" data-i18n="button.delete">
                    ${messages["button.delete"] || "Eliminar"}
                </button>
            </div>
        `;
        return div;
    }

    function ensureAtLeastOneAddress() {
        if (container.querySelectorAll(".address-block").length === 0) {
            container.appendChild(createAddressBlock());
        }
    }

    ensureAtLeastOneAddress();

    // ============================
    // AFEGIR ADREÇA
    // ============================
    addAddressBtn.addEventListener("click", () => {
        container.appendChild(createAddressBlock());
    });

    // ============================
    // ELIMINAR ADREÇA
    // ============================
    container.addEventListener("click", (e) => {
        if (e.target.classList.contains("remove-address-btn")) {
            const total = container.querySelectorAll(".address-block").length;
            if (total > 1) {
                e.target.closest(".address-block").remove();
            } else {
                alert(messages["validation.cannot_delete_last_address"] || 
                      "No es pot eliminar l'última adreça.");
            }
        }
    });

    // ============================
    // RESET FORMULARI
    // ============================
    resetBtn.addEventListener("click", () => {
        if (confirm(messages["confirm.reset"] || "Vols reiniciar el formulari?")) {
            form.reset();

            const blocks = container.querySelectorAll(".address-block");
            for (let i = 1; i < blocks.length; i++) {
                blocks[i].remove();
            }

            addressCounter = 2;
        }
    });

    // ============================
    // TANCAR FORMULARI
    // ============================
    closeBtn.addEventListener("click", () => {
        if (confirm(messages["confirm.close"] || "Vols tancar el formulari?")) {
            window.close();
        }
    });

    // ============================
    // ENVIAR FORMULARI (AMB JWT)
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
            alert(messages["validation.name_email_required"] || 
                  "El nom i l'email són obligatoris.");
            return;
        }

        document.querySelectorAll(".address-block").forEach(block => {
            const street = block.querySelector(".street").value.trim();
            const city = block.querySelector(".city").value.trim();
            if (street && city) {
                client.addresses.push({ street, city });
            }
        });

        if (client.addresses.length === 0) {
            alert(messages["validation.at_least_one_address"] || 
                  "Cal afegir com a mínim una adreça.");
            return;
        }

        try {
            const res = await apiFetch("/clients", {
                method: "POST",
                body: JSON.stringify(client)
            });

            alert(
                (messages["success.client_created"] || "Client creat correctament") +
                " (ID: " + res.id + ")"
            );

            form.reset();

            const blocks = container.querySelectorAll(".address-block");
            for (let i = 1; i < blocks.length; i++) {
                blocks[i].remove();
            }
            addressCounter = 2;

        } catch (err) {
            console.error(err);
            alert(err.message || messages["error.client_create"] || 
                  "Error en crear el client.");
        }

    });

});
