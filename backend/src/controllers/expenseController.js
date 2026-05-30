
const Expense = require("../models/Expense")
const getCategory = require("../utils/aiCategory")

// ADD EXPENSE
const addExpense = async (req, res) => {
  try {
    const { title, amount, category } = req.body

    let finalCategory = category

    if (!finalCategory || finalCategory === "") {
      finalCategory = await getCategory(title)
    }

    const expense = await Expense.create({
      title,
      amount,
      category: finalCategory,
    })

    res.status(201).json(expense)
  } catch (err) {
    console.log(err)

    res.status(500).json({
      message: "Server Error",
    })
  }
}

// GET EXPENSES
const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({
      createdAt: -1,
    })

    res.json(expenses)
  } catch (err) {
    res.status(500).json({
      message: "Server Error",
    })
  }
}

// DELETE EXPENSE
const deleteExpense = async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id)

    res.json({
      message: "Expense deleted",
    })
  } catch (err) {
    res.status(500).json({
      message: "Server Error",
    })
  }
}

// ADVANCED ANALYTICS
const getAnalytics = async (
  req,
  res
) => {
  try {
    const expenses = await Expense.find()

    const totalExpense = expenses.reduce(
      (acc, item) =>
        acc + Number(item.amount),
      0
    )

    const categoryTotals = {}

    expenses.forEach((item) => {
      if (
        !categoryTotals[item.category]
      ) {
        categoryTotals[
          item.category
        ] = 0
      }

      categoryTotals[
        item.category
      ] += Number(item.amount)
    })

    // TOP CATEGORY
    let topCategory = "None"
    let highest = 0

    Object.entries(
      categoryTotals
    ).forEach(([key, value]) => {
      if (value > highest) {
        highest = value
        topCategory = key
      }
    })

    // MONTHLY ANALYTICS
    const monthlyData = {}

    expenses.forEach((item) => {
      const date = new Date(
        item.createdAt
      )

      const month =
        date.toLocaleString(
          "default",
          {
            month: "short",
          }
        )

      if (!monthlyData[month]) {
        monthlyData[month] = 0
      }

      monthlyData[month] += Number(
        item.amount
      )
    })

    // PREDICTION
    const months = Object.values(
      monthlyData
    )

    const predictedBudget =
      months.length > 0
        ? Math.round(
            months.reduce(
              (a, b) => a + b,
              0
            ) / months.length
          )
        : 0

    // SMART INSIGHTS
    const insights = []

    insights.push(
      `You spent most on ${topCategory}.`
    )

    insights.push(
      `Your total expense is ₹${totalExpense}.`
    )

    insights.push(
      `Predicted next month expense is ₹${predictedBudget}.`
    )

    insights.push(
      `You have added ${expenses.length} expenses.`
    )

    res.json({
      totalExpense,
      topCategory,
      predictedBudget,
      monthlyData,
      categoryTotals,
      insights,
    })
  } catch (err) {
    console.log(err)

    res.status(500).json({
      message: "Server Error",
    })
  }
}

module.exports = {
  addExpense,
  getExpenses,
  deleteExpense,
  getAnalytics,
}