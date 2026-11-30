const express = require("express");
const session = require("express-session");
const bcrypt = require("bcrypt");
const path = require("path");
const db = require("./database/database");
const app = express();
const PORT = 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: process.env.SESSION_SECRET || "login-system-demo-secret-change-this",
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        maxAge: 30 * 60 * 1000
    }
}));
app.use(express.static(path.join(__dirname, "public")));
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "login.html"));
});
app.get("/dashboard", (req, res) => {
    if (!req.session.user) {
        return res.redirect("/login.html");
    }
    res.sendFile(path.join(__dirname, "dashboard", "dashboard.html"));
});
app.post("/api/register", async (req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        return res.status(400).json({
            message: "Please fill in all fields."
        });
    }
    const cleanUsername = username.trim();
    const cleanEmail = email.trim().toLowerCase();
    if (cleanUsername.length < 3) {
        return res.status(400).json({
            message: "Username must contain at least 3 characters."
        });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return res.status(400).json({
            message: "Please enter a valid email address."
        });
    }
    if (!/^(?=.*[0-9]).{8,}$/.test(password)) {
        return res.status(400).json({
            message: "Password must have at least 8 characters and one number."
        });
    }
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        db.run(`INSERT INTO users (username, email, password) VALUES (?, ?, ?)`,
            [cleanUsername, cleanEmail, hashedPassword],
            function (error) {
                if (error) {
                    if (error.message.includes("UNIQUE")) {
                        return res.status(409).json({
                            message: "Username or email already exists."
                        });
                    }
                    return res.status(500).json({
                        message: "Registration failed. Please try again."
                    });
                }
                res.status(201).json({
                    message: "Registration successful! Please log in."
                });
            }
        );
    } catch (error) {
        res.status(500).json({
            message: "Something went wrong."
        });
    }
});
app.post("/api/login", (req, res) => {
    const { login, password } = req.body;
    if (!login || !password) {
        return res.status(400).json({
            message: "Please enter your username/email and password."
        });
    }
    const userInput = login.trim();
    db.get(
        `SELECT * FROM users
         WHERE LOWER(username) = LOWER(?) OR email = ?`,
        [userInput, userInput.toLowerCase()],
        async (error, user) => {
            if (error) {
                return res.status(500).json({
                    message: "Login failed. Please try again."
                });
            }
            if (!user) {
                return res.status(401).json({
                    message: "Invalid username/email or password."
                });
            }
            try {
                const passwordMatch = await bcrypt.compare(
                    password,
                    user.password
                );
                if (!passwordMatch) {
                    return res.status(401).json({
                        message: "Invalid username/email or password."
                    });
                }
                req.session.regenerate((sessionError) => {
                    if (sessionError) {
                        return res.status(500).json({
                            message: "Unable to create login session."
                        });
                    }
                    req.session.user = {
                        id: user.id,
                        username: user.username,
                        email: user.email
                    };
                    res.json({
                        message: "Login successful!",
                        username: user.username
                    });
                });
            } catch (compareError) {
                res.status(500).json({
                    message: "Something went wrong."
                });
            }
        }
    );
});

// Check login session
app.get("/api/me", (req, res) => {
    if (!req.session.user) {
        return res.status(401).json({
            message: "Please log in first."
        });
    }

    res.json({
        user: req.session.user
    });
});

// Logout API
app.post("/api/logout", (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).json({
                message: "Logout failed."
            });
        }

        res.clearCookie("connect.sid");

        res.json({
            message: "Logged out successfully."
        });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});