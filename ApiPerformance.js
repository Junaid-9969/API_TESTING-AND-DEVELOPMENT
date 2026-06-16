const express = require("express");

const compression = require("compression");

const app = express();

app.use(compression());

app.get("/students", (req, res) => {

    const students = [];

    for (let i = 1; i <= 1000; i++) {

        students.push({
            id: i,
            name: `Student ${i}`
        });

    }

    res.json(students);

});

app.listen(3000, () => {

    console.log("Server running on port 3000");

});