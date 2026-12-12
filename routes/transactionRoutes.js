const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
    getTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction
} = require("../controllers/transactionController");

// Protect all transaction routes with JWT middleware
router.use(protect);

// REST routes for /api/transactions
router.get("/", getTransactions);
router.post("/", createTransaction);
router.put("/:id", updateTransaction);
router.delete("/:id", deleteTransaction);

module.exports = router;