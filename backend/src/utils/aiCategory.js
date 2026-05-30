const {
  GoogleGenerativeAI,
} = require("@google/generative-ai")

const genAI =
  new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
  )

// LOCAL FALLBACK AI
const localCategory = (title) => {
  const text = title.toLowerCase()

  const foodWords = [
    "pizza",
    "burger",
    "tea",
    "coffee",
    "biryani",
    "noodles",
    "food",
    "juice",
    "milk",
    "sandwich",
    "dosa",
    "idly",
    "rice",
    "cake",
  ]

  const travelWords = [
    "bus",
    "train",
    "uber",
    "ola",
    "flight",
    "petrol",
    "diesel",
    "taxi",
  ]

  const shoppingWords = [
    "shirt",
    "shoe",
    "mobile",
    "laptop",
    "watch",
    "bag",
    "dress",
  ]

  const billWords = [
    "electricity",
    "wifi",
    "recharge",
    "water bill",
    "gas bill",
    "rent",
  ]

  const entertainmentWords = [
    "movie",
    "netflix",
    "spotify",
    "game",
    "music",
  ]

  const containsWord = (words) =>
    words.some((word) =>
      text.includes(word)
    )

  if (containsWord(foodWords))
    return "Food"

  if (containsWord(travelWords))
    return "Travel"

  if (
    containsWord(shoppingWords)
  )
    return "Shopping"

  if (containsWord(billWords))
    return "Bills"

  if (
    containsWord(
      entertainmentWords
    )
  )
    return "Entertainment"

  return "Other"
}

const getCategory = async (
  title
) => {
  try {
    console.log(
      "🤖 Trying Gemini AI..."
    )

    const model =
      genAI.getGenerativeModel({
        model: "gemini-2.0-flash",
      })

    const result =
      await model.generateContent(
        `
Classify this expense.

Return ONLY ONE WORD:

Food
Travel
Shopping
Bills
Entertainment
Other

Expense: ${title}
`
      )

    const response =
      await result.response

    const text = response
      .text()
      .trim()

    console.log(
      "🎯 GEMINI CATEGORY:",
      text
    )

    return text
  } catch (err) {
    console.log(
      "⚠ Gemini failed"
    )

    console.log(
      "🔁 Using Local AI..."
    )

    const local =
      localCategory(title)

    console.log(
      "🎯 LOCAL CATEGORY:",
      local
    )

    return local
  }
}

module.exports = getCategory