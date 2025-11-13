window.addEventListener("DOMContentLoaded", async () => {
const response = await fetch("../api/auth/auth.php", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",});
const authResult = await response.json();
console.log(authResult);
if (authResult.token === false) {
    window.location.href = "../login.html";
}
else {
    document.getElementById("nameAdmin").textContent = authResult.user_name;
}
const logoutButton = document.getElementById("logoutButton");
logoutButton.addEventListener("click", async () => {
    const response = await fetch("../api/auth/logout.php", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
    });
    window.location.href = "../login.html";
  });
}); 