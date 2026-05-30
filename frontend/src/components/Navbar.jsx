function Navbar() {
  return (
    <div className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="text-2xl font-bold">
        AI Expense Platform
      </h1>

      <button className="bg-white text-blue-600 px-4 py-2 rounded">
        Login
      </button>
    </div>
  )
}

export default Navbar