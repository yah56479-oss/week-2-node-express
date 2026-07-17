const express = require("express");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT

app.use(express.json());

// Bonus middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to My Week 2 API!");
});

// Serve static files
app.use(express.static("public"));

// POST /user
app.post("/user", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email are required."
        });
    }

    res.status(201).json({
        message: `Hello, ${name}!`
    });
});

// GET /user/:id
app.get("/user/:id", (req, res) => {
    res.json({
        id: req.params.id,
        name: "Sample User",
        email: "sample@example.com"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});