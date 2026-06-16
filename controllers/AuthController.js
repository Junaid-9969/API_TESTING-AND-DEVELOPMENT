const Auth = require("../models/Auth");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const SECRET_KEY = "mysecretkey";

exports.registerUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await Auth.create({
            email,
            password: hashedPassword
        });

        res.status(201).json({
            message: "User Registered",
            user
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

exports.loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await Auth.findOne({ email });

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {

            return res.status(400).json({
                message: "Invalid Password"
            });

        }

        const token = jwt.sign(
            { id: user._id },
            SECRET_KEY,
            { expiresIn: "1h" }
        );

        res.status(200).json({
            message: "Login Successful",
            token
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};