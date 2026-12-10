require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const transactionRoutes = require("./routes/transactionRoutes");
const authRoutes = require("./routes/authRoutes");


const app = express();
const PORT = process.env.PORT || 3000;

// Enable cross-origin requests and JSON body parsing
app.use(cors());
app.use(express.json());


// Mount transaction routes
app.use("/api/transactions", transactionRoutes);

// Mount auth routes
app.use("/api/auth", authRoutes);

// Handle unknown API routes with a clean 404 JSON response
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

// Handle malformed JSON payloads and unexpected server errors
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({ message: "Invalid JSON payload" });
    }
    res.status(500).json({ message: "Internal server error", error: err.message });
});

// Connect to MongoDB first, then start the HTTP server
async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
}

startServer();