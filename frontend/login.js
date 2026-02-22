document.getElementById("loginForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch("http://127.0.0.1:5000/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {

            sessionStorage.setItem("loggedIn", "true");
            alert("Login successful!");
            window.location.href = "index.html";

        } else {
            alert(data.message);
        }

    } catch (error) {
        alert("Server not reachable");
    }

});