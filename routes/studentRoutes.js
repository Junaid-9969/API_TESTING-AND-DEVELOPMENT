const express = require("express");

const router = express.Router();

const {
    createStudent,
    getStudents
} = require("../controllers/studentController");

const authMiddleware = require("../middleware/authmiddleware");

router.post("/students", createStudent);

router.get("/students", authMiddleware, getStudents);

module.exports = router;