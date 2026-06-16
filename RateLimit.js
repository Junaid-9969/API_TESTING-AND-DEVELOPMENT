const express = require("express");

const rateLimit = require("express-rate-limit");

const app = express();

const limiter = rateLimit({

    windowMs: 1 * 60 * 1000,

    max: 5,

    message: "Too many requests, please try again later"

});

app.use(limiter);

app.get("/", (req, res) => {

    res.send("API Rate Limiting Working");

});

app.listen(3000, () => {

    console.log("Server running on port 3000");

});