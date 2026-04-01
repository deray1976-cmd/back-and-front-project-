document.addEventListener("DOMContentLoaded", () => {
    const loginBtn = document.getElementById("loginBtn");
    const errorBox = document.getElementById("error");

    loginBtn.addEventListener("click", async () => {
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();

        errorBox.style.display = "none";

        if (!username || !password) {
            errorBox.textContent = "Cal introduir usuari i contrasenya";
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
                errorBox.textContent = data.message || "Error de login";
                errorBox.style.display = "block";
                return;
            }

            const data = await res.json();

            // Guardar token JWT
            localStorage.setItem("authToken", data.token);

            // Redirigir a la teva aplicació Spring Boot
            window.location.href = "http://localhost:8080/index.html";

        } catch (err) {
            errorBox.textContent = "Error de connexió amb el servidor";
            errorBox.style.display = "block";
        }
    });
});
