document.addEventListener("DOMContentLoaded", () => {
    const loginBtn = document.getElementById("loginBtn");
    const errorBox = document.getElementById("error");

    loginBtn.addEventListener("click", async () => {
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();

        errorBox.style.display = "none";

        if (!username || !password) {
            errorBox.textContent = "Veuillez saisir un nom d'utilisateur et un mot de passe";
            errorBox.style.display = "block";
            return;
        }

        try {
            const res = await fetch("http://localhost:3000/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password })
            });

            if (!res.ok) {
                const data = await res.json();
                errorBox.textContent = data.message || "Erreur de connexion";
                errorBox.style.display = "block";
                return;
            }

            const data = await res.json();

            // Stocker le token JWT
            localStorage.setItem("authToken", data.token);

            // Redirection vers l'application frontend
            window.location.href = "../templates/index.html";

        } catch (err) {
            errorBox.textContent = "Erreur de connexion au serveur";
            errorBox.style.display = "block";
        }
    });
});
