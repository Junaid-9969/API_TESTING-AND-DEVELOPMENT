const express = require("express");

const { body, validationResult } = require("express-validator");

const app = express();

app.use(express.json());

app.post(
    "/register",

    [
        body("name")
            .notEmpty()
            .withMessage("Name is required"),

        body("email")
            .isEmail()
            .withMessage("Valid email is required"),

        body("age")
            .isInt({ min: 1 })
            .withMessage("Age must be greater than 0")
    ],

    (req, res) => {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {

            return res.status(400).json({
                errors: errors.array()
            });

        }

        res.status(201).json({
            message: "Registration Successful",
            data: req.body
        });

    }
);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});