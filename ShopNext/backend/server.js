
const express = require("express");

const app = express();
const PORT = 5000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to ShopNest Backend!");
});

app.listen(PORT, () => {
    console.log(`ShopNest server running on port ${PORT}`);
});