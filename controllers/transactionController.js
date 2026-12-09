const mongoose = require("mongoose");
const Transaction = require("../models/Transaction");

// Fetch all transactions sorted from newest to oldest
async function getTransactions(req, res) {
    try {
        const transactions = await Transaction.find();
        const sorted = transactions.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        res.json(sorted);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch transactions", error: error.message });
    }
}

// Create a new transaction in MongoDB
async function createTransaction(req, res) {
    try {
        const newTransaction = await Transaction.create(req.body);
        res.status(201).json(newTransaction);
    } catch (error) {
        res.status(400).json({ message: "Invalid transaction data", error: error.message });
    }
}

// Update an existing transaction by ID
async function updateTransaction(req, res) {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid transaction ID format" });
        }

        const updated = await Transaction.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!updated) return res.status(404).json({ message: "Transaction not found" });
        res.json(updated);
    } catch (error) {
        res.status(400).json({ message: "Failed to update transaction", error: error.message });
    }
}

// Delete a transaction by ID
async function deleteTransaction(req, res) {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid transaction ID format" });
        }

        const deleted = await Transaction.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Transaction not found" });
        res.json({ message: "Transaction deleted successfully", id: deleted._id });
    } catch (error) {
        res.status(400).json({ message: "Failed to delete transaction", error: error.message });
    }
}

module.exports = {
    getTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction
};