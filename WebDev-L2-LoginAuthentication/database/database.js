const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const dbPath = path.join(__dirname, "users.db");
const db = new sqlite3.Database(dbPath, (error) => {
    if (error) {
        console.log("Database connection failed:", error.message);
    } else {
        console.log("Connected to SQLite database.");
    }
});
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT NOT NULL UNIQUE, email TEXT NOT NULL UNIQUE, password TEXT NOT NULL)`);
});
module.exports = db;