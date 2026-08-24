import { supabase } from "./supabase"

function shuffle(array) {
  const shuffled = [...array]

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))

    ;[shuffled[i], shuffled[j]] = [
      shuffled[j],
      shuffled[i],
    ]
  }

  return shuffled
}

export async function getQuestions() {
  const { data, error } = await supabase
    .from("questions")
    .select("*")

  if (error) {
    throw error
  }

  const questions = data.map((question) => {
    const options = [...question.options]

    const correctOption = options[question.correct_answer]

    const shuffledOptions = shuffle(options)

    return {
      id: question.id,
      question: question.question,
      options: shuffledOptions,
      correctAnswer: shuffledOptions.indexOf(correctOption),
      category: question.category,
      explanation: question.explanation,
      difficulty: question.difficulty,
    }
  })

  return shuffle(questions).slice(0, 10)
}