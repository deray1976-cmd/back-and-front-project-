document.addEventListener("DOMContentLoaded", async () => {

    if (window.i18nReady) await window.i18nReady;
    const messages = window.messages || {};

    const list = document.getElementById("addressList");
    const addBtn = document.getElementById("addAddressBtn");
    const saveBtn = document.getElementById("saveBtn");
    const closeBtn = document.getElementById("closeBtn");

    const stored = localStorage.getItem("popupClientData");
    if (!stored) {
        alert(messages.error?.address_load);
        return;
    }

    const client = JSON.parse(stored);

    function renderAddresses() {
        list.innerHTML = "";

        client.addresses.forEach(addr => {
            const block = document.createElement("div");
            block.className = "address-block";
            block.dataset.id = addr.id ?? "";

            block.innerHTML = `
                <div class="address-fields">
                    <div class="form-row">
                        <label>${messages.client?.address}</label>
                        <input type="text" class="street" value="${addr.street || ""}">
                    </div>
                    <div class="form-row">
                        <label>${messages.client?.city}</label>
                        <input type="text" class="city" value="${addr.city || ""}">
                    </div>
                </div>
                <button class="remove-address-btn">
                    ${messages.button?.delete}
                </button>
            `;

            list.appendChild(block);
        });

        attachBlockListeners();

        if (window.applyTranslations) applyTranslations();
    }

    function attachBlockListeners() {
        document.querySelectorAll(".remove-address-btn").forEach(btn => {
            btn.onclick = async () => {
                const block = btn.closest(".address-block");
                const addressId = block.dataset.id;

                if (client.addresses.length <= 1) {
                    alert(messages.validation?.cannot_delete_last_address);
                    return;
                }

                if (!confirm(messages.confirm?.delete_client)) return;

                if (!addressId) {
                    client.addresses = client.addresses.filter(a => a !== block);
                    renderAddresses();
                    return;
                }

                try {
                    await apiFetch(`/clients/${client.id}/addresses/${addressId}`, {
                        method: "DELETE"
                    });
                    client.addresses = client.addresses.filter(a => a.id != addressId);
                    renderAddresses();
                } catch (err) {
                    console.error(err);
                    alert(messages.error?.address_load);
                }
            };
        });
    }

    addBtn.onclick = () => {
        client.addresses.push({
            id: null,
            street: "",
            city: "",
            clientId: client.id
        });
        renderAddresses();
    };

    saveBtn.onclick = async () => {
        const updatedAddresses = [];

        document.querySelectorAll(".address-block").forEach(block => {
            const street = block.querySelector(".street").value.trim();
            const city = block.querySelector(".city").value.trim();
            const id = block.dataset.id ? Number(block.dataset.id) : null;

            if (street && city) {
                updatedAddresses.push({ id, street, city, clientId: client.id });
            }
        });

        if (updatedAddresses.length === 0) {
            alert(messages.validation?.at_least_one_address);
            return;
        }

        try {
            await apiFetch(`/clients/${client.id}/addresses`, {
                method: "PUT",
                body: JSON.stringify(updatedAddresses)
            });
            alert(messages.success?.client_saved);
            window.close();
        } catch (err) {
            console.error(err);
            alert(messages.error?.address_load);
        }
    };

    closeBtn.onclick = () => {
        if (confirm(messages.confirm?.close)) window.close();
    };

    renderAddresses();
});
