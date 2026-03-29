const express = require("express");

const app = express();
app.use(express.json());

app.get("/ping", async (req, res) => {
    res.status(200).send("pong");
});

app.listen(4200, () => {
    console.log("API running on port 4200");
});
