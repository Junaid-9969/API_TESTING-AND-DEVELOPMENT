const express = require("express");

const app = express();

const students = [
   { id: 1, name: "Alex", course: "Java" },
    { id: 2, name: "John", course: "Ai" },
    { id: 3, name: "Priyanka", course: "Data Science" },
    { id: 4, name: "Seher", course: "Web Development" },
    { id: 5, name: "Jay", course: "Full-Stack" }
];

app.get("/students", (req, res) => {

    const search = req.query.search;

    if (!search) {
        return res.json(students);
    }

    const results = students.filter(student =>
        student.name.toLowerCase().includes(search.toLowerCase())
    );

    res.json(results);

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});