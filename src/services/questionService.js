import { supabase } from "./supabase"

export async function getQuestions() {
  const { data, error } = await supabase
    .from("questions")
    .select("*")
    .order("id")

  if (error) {
    throw error
  }

  return data.map((question) => ({
    id: question.id,
    question: question.question,
    options: question.options,
    correctAnswer: question.correct_answer,
    category: question.category,
    explanation: question.explanation,
    difficulty: question.difficulty,
  }))
}