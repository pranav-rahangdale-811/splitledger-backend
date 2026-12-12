// models/Transaction.js
const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
    {   
        user: {type: mongoose.Schema.Types.ObjectId,ref: "User",
        required: true},
        title: { type: String, required: true, trim: true },
        amount: { type: Number, required: true, min: 1 },
        type: { type: String, enum: ["income", "expense"], required: true },
        category: { type: String, default: "general", trim: true },
        splitCount: { type: Number, default: 1, min: 1 }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Transaction", transactionSchema);