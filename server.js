require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json()); // Parse JSON

// Root endpoint
app.get("/", (req, res) => {
    res.send("Node.js + Express + MySQL API running...");
});

/*
==============================================
    CRUD API ROUTES FOR USERS
==============================================
*/

// Get all users
app.get("/users", (req, res) => {
    db.query("SELECT * FROM users", (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
});

// Get one user
app.get("/users/:id", (req, res) => {
    db.query("SELECT * FROM users WHERE id = ?", [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results[0]);
    });
});

// Create a new user
app.post("/users", (req, res) => {
    const { name, email, password } = req.body;
    const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    db.query(sql, [name, email, password], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ id: result.insertId, name, email });
    });
});

// Update user
app.put("/users/:id", (req, res) => {
    const { name, email, password } = req.body;
    const sql = "UPDATE users SET name=?, email=?, password=? WHERE id=?";
    db.query(sql, [name, email, password, req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "User updated" });
    });
});

// Delete user
app.delete("/users/:id", (req, res) => {
    db.query("DELETE FROM users WHERE id = ?", [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "User deleted" });
    });
});

/*
==============================================
    START SERVER
==============================================
*/
app.listen(process.env.PORT, () => {
    console.log("Server running on port " + process.env.PORT);
});
