import express from "express";
import cors from "cors";
import sequelize from "./src/config/database.js";

const app = express();

app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
    res.send("Backend server is running");
});


// Test MySQL connection
const connectDatabase = async () => {
    try {
        await sequelize.authenticate();
        console.log("Database connected successfully");
    } catch (error) {
        console.log("Database connection failed");
        console.log(error.message);
    }
};


const PORT = 5000;

app.listen(PORT, async () => {
    await connectDatabase();
    console.log(`Server running on port ${PORT}`);
});