const express = require("express");

const app = express();

app.use(express.json());

const students = [
    {
        id: 1,
        name: "Alex"
    }
];

app.get("/students/:id", (req, res) => {

    try {

        const student = students.find(
            s => s.id === parseInt(req.params.id)
        );

        if (!student) {

            return res.status(404).json({
                success: false,
                message: "Student not found"
            });

        }

        res.status(200).json({
            success: true,
            message: "Student fetched successfully",
            data: student
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});