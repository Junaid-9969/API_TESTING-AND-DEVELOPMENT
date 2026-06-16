const express = require("express");

const app = express();

app.use(express.json());

let students = [];

app.get("/", (req, res) => {

    res.send("Postman API Testing Working");

});

app.post("/students", (req, res) => {

    students.push(req.body);

    res.status(201).json({
        message: "Student Added",
        data: students
    });

});

app.get("/students", (req, res) => {

    res.status(200).json(students);

});

app.put("/students/:id", (req, res) => {

    const id = req.params.id;

    students[id] = req.body;

    res.json({
        message: "Student Updated",
        data: students
    });

});

app.delete("/students/:id", (req, res) => {

    const id = req.params.id;

    students.splice(id, 1);

    res.json({
        message: "Student Deleted",
        data: students
    });

});

app.listen(3000, () => {

    console.log("Server running on port 3000");

});