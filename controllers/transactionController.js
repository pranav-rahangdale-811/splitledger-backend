const mongoose = require("mongoose");
const Transaction = require("../models/Transaction");

// Fetch only the logged-in user's transactions sorted from newest to oldest
async function getTransactions(req, res) {
    try {
        const transactions = await Transaction.find({ user: req.userId });
        const sorted = transactions.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        res.json(sorted);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch transactions", error: error.message });
    }
}

// Create a new transaction owned by the logged-in user
async function createTransaction(req, res) {
    try {
        const newTransaction = await Transaction.create({
            ...req.body,
            user: req.userId
        });
        res.status(201).json(newTransaction);
    } catch (error) {
        res.status(400).json({ message: "Invalid transaction data", error: error.message });
    }
}

// Update a transaction only if it belongs to the logged-in user
async function updateTransaction(req, res) {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid transaction ID format" });
        }

        const existing = await Transaction.findById(req.params.id);
        if (!existing) {
            return res.status(404).json({ message: "Transaction not found" });
        }

        // Prevent a user from modifying another user's transaction
        if (existing.user.toString() !== req.userId) {
            return res.status(403).json({ message: "Not authorized to update this transaction" });
        }

        const updated = await Transaction.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        res.json(updated);
    } catch (error) {
        res.status(400).json({ message: "Failed to update transaction", error: error.message });
    }
}

// Delete a transaction only if it belongs to the logged-in user
async function deleteTransaction(req, res) {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid transaction ID format" });
        }

        const existing = await Transaction.findById(req.params.id);
        if (!existing) {
            return res.status(404).json({ message: "Transaction not found" });
        }

        // Prevent a user from deleting another user's transaction
        if (existing.user.toString() !== req.userId) {
            return res.status(403).json({ message: "Not authorized to delete this transaction" });
        }

        await Transaction.findByIdAndDelete(req.params.id);
        res.json({ message: "Transaction deleted successfully", id: existing._id });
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