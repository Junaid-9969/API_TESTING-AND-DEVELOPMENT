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

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 2;
    const course = req.query.course;

    let filteredStudents = students;

    if (course) {
        filteredStudents = students.filter(
            student => student.course === course
        );
    }

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const results = filteredStudents.slice(
        startIndex,
        endIndex
    );

    res.json({
        page,
        limit,
        totalRecords: filteredStudents.length,
        data: results
    });

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});