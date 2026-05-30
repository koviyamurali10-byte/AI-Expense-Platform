import {
  useEffect,
  useState,
} from "react"

import axios from "axios"

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts"

const Dashboard = () => {
  const [expenses, setExpenses] =
    useState([])

  const [analytics, setAnalytics] =
    useState(null)

  const [title, setTitle] =
    useState("")

  const [amount, setAmount] =
    useState("")

  const fetchExpenses = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/expenses"
    )

    setExpenses(res.data)
  }

  const fetchAnalytics = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/expenses/analytics"
    )

    setAnalytics(res.data)
  }

  useEffect(() => {
    fetchExpenses()
    fetchAnalytics()
  }, [])

  const addExpense = async (e) => {
    e.preventDefault()

    await axios.post(
      "http://localhost:5000/api/expenses",
      {
        title,
        amount,
      }
    )

    setTitle("")
    setAmount("")

    fetchExpenses()
    fetchAnalytics()
  }

  const deleteExpense = async (
    id
  ) => {
    await axios.delete(
      `http://localhost:5000/api/expenses/${id}`
    )

    fetchExpenses()
    fetchAnalytics()
  }

  const pieData = analytics
    ? Object.entries(
        analytics.categoryTotals
      ).map(([name, value]) => ({
        name,
        value,
      }))
    : []

  const monthlyData = analytics
    ? Object.entries(
        analytics.monthlyData
      ).map(([month, amount]) => ({
        month,
        amount,
      }))
    : []

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-4xl font-bold text-cyan-400 mb-6">
        AI Expense Dashboard
      </h1>

      {/* FORM */}
      <form
        onSubmit={addExpense}
        className="bg-gray-900 p-6 rounded-2xl mb-6 flex gap-4"
      >
        <input
          type="text"
          placeholder="Expense title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          className="p-3 rounded-xl bg-black border border-cyan-400 w-full"
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
          className="p-3 rounded-xl bg-black border border-cyan-400 w-full"
        />

        <button className="bg-cyan-500 px-6 rounded-xl font-bold">
          Add
        </button>
      </form>

      {/* SUMMARY CARDS */}
      {analytics && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-900 p-6 rounded-2xl shadow-lg">
            <h2 className="text-cyan-400 text-lg">
              Total Expense
            </h2>

            <p className="text-3xl font-bold mt-2">
              ₹{analytics.totalExpense}
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-2xl shadow-lg">
            <h2 className="text-cyan-400 text-lg">
              Top Category
            </h2>

            <p className="text-3xl font-bold mt-2">
              {analytics.topCategory}
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-2xl shadow-lg">
            <h2 className="text-cyan-400 text-lg">
              Budget Prediction
            </h2>

            <p className="text-3xl font-bold mt-2">
              ₹{analytics.predictedBudget}
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-2xl shadow-lg">
            <h2 className="text-cyan-400 text-lg">
              Expense Count
            </h2>

            <p className="text-3xl font-bold mt-2">
              {expenses.length}
            </p>
          </div>
        </div>
      )}

      {/* CHARTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* PIE CHART */}
        <div className="bg-gray-900 p-6 rounded-2xl">
          <h2 className="text-2xl text-cyan-400 mb-4">
            Expense Analytics
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={100}
                label
              >
                {pieData.map(
                  (_, index) => (
                    <Cell
                      key={index}
                    />
                  )
                )}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* BAR CHART */}
        <div className="bg-gray-900 p-6 rounded-2xl">
          <h2 className="text-2xl text-cyan-400 mb-4">
            Monthly Analytics
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <BarChart
              data={monthlyData}
            >
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Bar dataKey="amount" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* LINE CHART */}
      <div className="bg-gray-900 p-6 rounded-2xl mb-8">
        <h2 className="text-2xl text-cyan-400 mb-4">
          Spending Trend
        </h2>

        <ResponsiveContainer
          width="100%"
          height={300}
        >
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Line dataKey="amount" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* AI INSIGHTS */}
      {analytics && (
        <div className="bg-gray-900 p-6 rounded-2xl mb-8">
          <h2 className="text-2xl text-cyan-400 mb-4">
            Smart AI Insights
          </h2>

          <div className="space-y-3">
            {analytics.insights.map(
              (item, index) => (
                <div
                  key={index}
                  className="bg-black p-4 rounded-xl border border-cyan-400"
                >
                  {item}
                </div>
              )
            )}
          </div>
        </div>
      )}

      {/* EXPENSE LIST */}
      <div className="bg-gray-900 p-6 rounded-2xl">
        <h2 className="text-2xl text-cyan-400 mb-4">
          Expense History
        </h2>

        <div className="space-y-4">
          {expenses.map((expense) => (
            <div
              key={expense._id}
              className="bg-black p-4 rounded-xl flex justify-between items-center"
            >
              <div>
                <h3 className="text-xl font-bold">
                  {expense.title}
                </h3>

                <p>
                  ₹{expense.amount}
                </p>

                <p className="text-cyan-400">
                  {expense.category}
                </p>
              </div>

              <button
                onClick={() =>
                  deleteExpense(
                    expense._id
                  )
                }
                className="bg-red-500 px-4 py-2 rounded-xl"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
