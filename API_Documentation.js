const express = require("express");

const swaggerUI = require("swagger-ui-express");

const swaggerJsDoc = require("swagger-jsdoc");

const app = express();

app.use(express.json());

const options = {

    definition: {
        openapi: "3.0.0",

        info: {
            title: "Student API",
            version: "1.0.0",
            description: "API Documentation using Swagger"
        },

        servers: [
            {
                url: "http://localhost:3000"
            }
        ]
    },

    apis: ["./API_Documentation.js"]

};

const swaggerSpec = swaggerJsDoc(options);

app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec));

/**
 * @swagger
 * /students:
 *   get:
 *     summary: Get all students
 *     responses:
 *       200:
 *         description: Students fetched successfully
 */

app.get("/students", (req, res) => {

    res.json([
        {
            id: 1,
            name: "Alex",
            course: "Java"
        }
    ]);

});

app.listen(3000, () => {

    console.log("Server running on port 3000");

});