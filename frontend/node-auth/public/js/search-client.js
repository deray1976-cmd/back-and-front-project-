//=======================================================================*
//                  search-clients.js (MULTIIDIOMA JSON)
//=======================================================================*

const searchForm = document.getElementById("searchForm");
const table = document.getElementById("resultsTable");
const tbody = table.querySelector("tbody");
const addClientBtn = document.getElementById("addClientBtn");
const showAllBtn = document.getElementById("showAllBtn");
const resetBtn = document.getElementById("resetBtn");

table.style.display = "none";

// ============================
// FETCH CLIENTS
// ============================
function fetchClients(endpoint) {
    apiFetch(endpoint)
        .then(data => renderTable(data))
        .catch(err => {
            console.error("Error fetching clients:", err);
            renderTable([]);
        });
}

// ============================
// SEARCH
// ============================
searchForm.addEventListener("submit", e => {
    e.preventDefault();
    const params = new URLSearchParams();

    ["Name","Surname","Edat","Dni","Email"].forEach(id => {
        const val = document.getElementById("search" + id).value.trim();
        if (val) params.append(id.toLowerCase(), val);
    });

    fetchClients(`/clients?${params.toString()}`);
});

showAllBtn.addEventListener("click", () => {
    ["Name","Surname","Edat","Dni","Email"].forEach(id =>
        document.getElementById("search" + id).value = ""
    );
    fetchClients(`/clients`);
});

addClientBtn.addEventListener("click", () => {
    window.open("/templates/client-form.html", "_blank", "width=800,height=1000");
});

resetBtn.addEventListener("click", () => window.location.href = `/`);

// ============================
// RENDER TABLE
// ============================
function renderTable(clients) {
    tbody.innerHTML = "";
    table.style.display = "table";

    if (!clients || clients.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;">${messages.no_results}</td></tr>`;
        return;
    }

    clients.forEach(client => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${client.id}</td>
            <td class="name">${client.name}</td>
            <td class="surname">${client.surname || ""}</td>
            <td class="edat">${client.edat ?? ""}</td>
            <td class="dni">${client.dni || ""}</td>
            <td class="email">${client.email}</td>
            <td><button class="show-address-btn" data-id="${client.id}">${messages.button.show_address}</button></td>
            <td>
                <button class="update-btn" data-id="${client.id}">${messages.button.update}</button>
                <button class="delete-btn" data-id="${client.id}">${messages.button.delete}</button>
            </td>
        `;
        tbody.appendChild(row);
    });

    attachActionListeners();
}

// ============================
// ACTION LISTENERS
// ============================
function attachActionListeners() {
    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.onclick = () => {
            const row = btn.closest("tr");
            const clientId = btn.dataset.id;

            if (confirm(messages.confirm.delete_client)) {
                deleteClient(clientId, row);
            }
        };
    });

    document.querySelectorAll(".update-btn").forEach(btn => {
        btn.onclick = () => {
            const row = btn.closest("tr");
            btn.textContent === messages.button.update
                ? enableEdit(btn)
                : saveEdit(btn, row);
        };
    });

    document.querySelectorAll(".show-address-btn").forEach(btn => {
        btn.onclick = () => showAddresses(btn.dataset.id);
    });
}

// ============================
// ENABLE / SAVE EDIT
// ============================
function enableEdit(btn) {
    const row = btn.closest("tr");
    ["name","surname","edat","dni","email"].forEach(cls => {
        const cell = row.querySelector(`.${cls}`);
        const val = cell.textContent.trim();
        cell.innerHTML = `<input type="${cls==="edat"?"number":"text"}" class="${cls}-input" value="${val}">`;
    });
    btn.textContent = messages.button.save;
}

async function saveEdit(btn, row) {
    const clientId = row.querySelector("td:first-child").textContent;

    const updated = {
        id: clientId,
        name: row.querySelector(".name-input").value.trim(),
        surname: row.querySelector(".surname-input").value.trim(),
        edat: parseInt(row.querySelector(".edat-input").value.trim()) || 0,
        dni: row.querySelector(".dni-input").value.trim(),
        email: row.querySelector(".email-input").value.trim()
    };

    if (!updated.name || !updated.email) {
        alert(messages.validation.name_email_required);
        return;
    }

    try {
        await apiFetch(`/clients/${clientId}`, {
            method: "PUT",
            body: JSON.stringify(updated)
        });

        ["name","surname","edat","dni","email"].forEach(cls => {
            row.querySelector(`.${cls}`).textContent = updated[cls] ?? "";
        });

        btn.textContent = messages.button.update;
        alert(messages.success.client_updated);

    } catch (err) {
        console.error(err);
        alert(messages.error.client_update);
    }
}

// ============================
// DELETE CLIENT
// ============================
function deleteClient(id, row) {
    apiFetch(`/clients/${id}`, { method: "DELETE" })
        .then(() => {
            row.remove();
            alert(messages.success.client_deleted);
        })
        .catch(err => {
            console.error(err);
            alert(messages.error.client_delete);
        });
}

// ============================
// SHOW ADDRESSES POPUP
// ============================
function showAddresses(clientId) {
    apiFetch(`/clients/${clientId}?withAddresses=true`)
        .then(client => {

            localStorage.setItem("popupClientData", JSON.stringify({
                id: client.id,
                name: client.name,
                surname: client.surname || "",
                addresses: client.addresses || []
            }));

            window.open(
                "/templates/address-popup.html",
                "_blank",
                "width=1000,height=850"
            );
        })
        .catch(err => {
            console.error(err);
            alert(messages.error.address_load);
        });
}
