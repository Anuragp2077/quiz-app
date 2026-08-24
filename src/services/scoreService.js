import { supabase } from "./supabase"

export async function submitScore({
  playerName,
  score,
  totalQuestions,
  timeTaken,
}) {
  const { data, error } = await supabase
    .from("scores")
    .insert({
      player_name: playerName,
      score,
      total_questions: totalQuestions,
      time_taken: timeTaken,
    })
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function getLeaderboard() {
  const { data, error } = await supabase
    .from("scores")
    .select("*")
    .order("score", { ascending: false })
    .order("time_taken", { ascending: true })
    .limit(10)

  if (error) {
    throw error
  }

  return data
}