const express = require("express");
const mongoose = require("mongoose");

const studentRoutes = require("./routes/studentRoutes");
const authRoutes = require("./routes/AuthRoutes");

const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

app.get("/", (req, res) => {
    res.send("Authentication API Running");
});

app.use("/api", studentRoutes);

app.use("/api/auth", authRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});