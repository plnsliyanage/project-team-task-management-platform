import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import sequelize from "./src/config/database.js";

import "./src/models/index.js"; // Load models and relationships

import authRoutes from "./src/routes/authRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";


dotenv.config();

const app = express();


// Middlewares
app.use(cors());
app.use(express.json());


// Routes

// Authentication routes
app.use(
    "/api/auth",
    authRoutes
);


// User management routes
app.use(
    "/api/users",
    userRoutes
);


// Test API
app.get("/", (req, res) => {
    res.send("Backend server is running");
});


// Start server
const startServer = async () => {
    try {

        // Test MySQL connection
        await sequelize.authenticate();
        console.log("Database connected successfully");


        // Synchronize Sequelize models with database
        await sequelize.sync();
        console.log("Database synchronized successfully");


        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });


    } catch (error) {

        console.log("Database connection failed");
        console.log(error.message);

    }
};


// Start application
startServer();