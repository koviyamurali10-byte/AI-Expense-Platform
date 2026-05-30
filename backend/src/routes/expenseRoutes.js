const express = require("express")

const router = express.Router()

const {
  addExpense,
  getExpenses,
  deleteExpense,
  getAnalytics,
} = require("../controllers/expenseController")

router.post("/", addExpense)
router.get("/", getExpenses)
router.get("/analytics", getAnalytics)
router.delete("/:id", deleteExpense)

module.exports = router