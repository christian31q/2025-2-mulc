window.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("login-form");
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form));
        const response = await fetch("api/post/login.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });
        const result = await response.json();
        console.log(result);
        const respuestaSpan = document.getElementById("respuesta");
        respuestaSpan.textContent = result.message;
        if (result.status === "success") {
            const accesoSpan = document.getElementById("acceso");
            accesoSpan.innerHTML = `<a href="admin/index.html">Acceso a la administración</a>`;
            ////////////////////////////////////

        }
    });
})