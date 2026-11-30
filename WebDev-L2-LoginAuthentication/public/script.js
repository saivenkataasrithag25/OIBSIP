function showMessage(message, success = false) {
    const messageElement = document.getElementById("message");
    if (messageElement) {
        messageElement.textContent = message;

        if (success) {
            messageElement.className = "message success";
        } else {
            messageElement.className = "message error";
        }
    }
}
const registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener("submit", async function(event) {
        event.preventDefault();
        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        if (username.length < 3) {
            showMessage("Username must contain at least 3 characters.");
            return;
        }
        if (!/^(?=.*[0-9]).{8,}$/.test(password)) {
            showMessage("Password must have at least 8 characters and one number.");
            return;
        }
        try {
            const response = await fetch("/api/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    email: email,
                    password: password
                })
            });
            const data = await response.json();
            if (response.ok) {
                showMessage(data.message, true);
                registerForm.reset();
                setTimeout(function() {
                    window.location.href = "login.html";
                }, 1200);
            } else {
                showMessage(data.message);
            }
        } catch (error) {
            showMessage("Unable to connect to the server.");
        }
    });
}
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault();
        const login = document.getElementById("login").value.trim();
        const password = document.getElementById("password").value;
        try {
            const response = await fetch("/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    login: login,
                    password: password
                })
            });
            const data = await response.json();
            if (response.ok) {
                window.location.href = "dashboard.html";
            } else {
                showMessage(data.message);
            }
        } catch (error) {
            showMessage("Unable to connect to the server.");
        }
    });
}
if (document.body.dataset.page === "dashboard") {
    async function checkLogin() {
        try {
            const response = await fetch("/api/me");
            if (!response.ok) {
                window.location.href = "login.html";
                return;
            }
            const data = await response.json();
            const user = data.user;
            document.getElementById("displayUsername").textContent =
                user.username;
            document.getElementById("accountUsername").textContent =
                user.username;
            document.getElementById("accountEmail").textContent =
                user.email;
        } catch (error) {
            window.location.href = "login.html";
        }
    }
    checkLogin();
}
const logoutButton = document.getElementById("logoutBtn");
if (logoutButton) {
    logoutButton.addEventListener("click", async function() {
        try {
            const response = await fetch("/api/logout", {
                method: "POST"
            });
            if (response.ok) {
                window.location.href = "login.html";
            } else {
                alert("Unable to log out. Please try again.");
            }
        } catch (error) {
            alert("Unable to connect to the server.");
        }
    });
}