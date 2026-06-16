const express = require("express");

const app = express();

app.use(express.json());

const students = [
    {
        id: 1,
        name: "Alex",
        course: "Java"
    }
];

app.get("/api/v1/students", (req, res) => {

    res.json({
        version: "Version 1",
        data: students
    });

});

app.get("/api/v2/students", (req, res) => {

    res.json({
        version: "Version 2",
        totalStudents: students.length,
        data: students
    });

});

app.listen(3000, () => {

    console.log("Server running on port 3000");

});