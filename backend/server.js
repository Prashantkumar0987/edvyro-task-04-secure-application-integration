
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Import database
const db = require("./database/db");
const internshipRoutes = require("./routes/internships");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/internships", internshipRoutes);

// Health check API
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "InternHub API is running successfully!"
    });
});

// Database health check
app.get("/api/health", (req, res) => {
    try {
        db.prepare("SELECT 1").get();

        res.status(200).json({
            success: true,
            message: "API and database are working!"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
