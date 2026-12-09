require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Transaction = require("./models/Transactions");

const app = express();
const PORT = process.env.PORT || 3000;

// Allows cross-origin requests from the frontend app
app.use(cors());

// Parse incoming JSON reauests bodies
app.use(express.json());

app.get("/health", (req, res) => {
    res.json({ status: "ok", message: "Backend server chal raha hai" });
});

//  To fetch all transactions (GET)
// Fetch all transactions sorted from newest to oldest
app.get("/api/transactions", async (req, res) => {
    try {
        const transactions = await Transaction.find();
        const sortedTransactions = transactions.sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        res.json(sortedTransactions);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch transactions", error: error.message });
    }
});

//  To save new transaction (POST)
app.post("/api/transactions", async (req, res) => {
    try {
        const { title, amount, type, splitCount} = req.body;
        const newTransaction = await Transaction.create({
            title,
            amount,
            type,
            splitCount
        });
        res.status(201).json(newTransaction);
    } catch (error) {
        res.status(400).json({ message: "Invalid transaction data", error: error.message});
    }
});


// Update an existing transaction by ID (PUT)
app.put("/api/transactions/:id", async (req, res) => {
    try {

        // Validate MongoDB ObjectId before querying the database
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid transaction ID format"});
        }

        const { title, amount, type, splitCount } = req.body;
        const updatedTransaction = await Transaction.findByIdAndUpdate(
            req.params.id,
            { title, amount, type, splitCount },
            { new: true, runValidators: true }
        );

        // Return 404 if no document matches the given ID
        if (!updatedTransaction) {
            return res.status(404).json({ message: "Transaction not found" });
        }

        res.json(updatedTransaction);
    } catch (error) {
        res.status(400).json({ message: "Failed to update transaction", error: error.message });
    }
});



// Delete an existing transaction by ID
app.delete("/api/transactions/:id", async (req, res) => {
    try {

        // Validate MongoDB ObjectId before querying the database
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid transaction ID format"});
        }

        const deletedTransaction = await Transaction.findByIdAndDelete(req.params.id);

        // Return 404 if no document matches the given ID
        if (!deletedTransaction) {
            return res.status(404).json({ message: "Transaction not found" });
        }

        res.json({ message: "Transaction deleted successfully", id: deletedTransaction._id });
    } catch (error) {
        res.status(400).json({ message: "Failed to delete transaction", error: error.message });
    }
});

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

startServer();