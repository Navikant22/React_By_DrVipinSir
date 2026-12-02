
const express = require("express");

const app = express();
const PORT = 5000;

app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Node.js Backend!");
});

// API route
app.get("/api/users", (req, res) => {
    res.json([
        { id: 1, name: "Navikant" },
        { id: 2, name: "Rahul" }
    ]);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
