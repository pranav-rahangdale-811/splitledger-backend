const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        amount: {
            type: Number,
            required: true,
            min: 1
        },
        type: {
            type: String,
            enum: ["income", "expense"],
            required: true
        },
        splitCount: {
            type: Number,
            default: 1,
            min: 1
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Transaction", transactionSchema);