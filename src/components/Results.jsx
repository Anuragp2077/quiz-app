import { useEffect, useState } from "react"
import Leaderboard from "./Leaderboard"
import {
  getLeaderboard,
  submitScore,
} from "../services/scoreService"
import AnswerReview from "./AnswerReview"
import CategoryBreakdown from "./CategoryBreakdown"

function Results({
  score,
  total,
  timeTaken,
  questions,
  answers,
  onRestart,
}) {
  const [playerName, setPlayerName] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [scores, setScores] = useState([])
  const [error, setError] = useState("")

  const percentage = Math.round((score / total) * 100)

  useEffect(() => {
    async function loadLeaderboard() {
      try {
        const data = await getLeaderboard()
        setScores(data)
      } catch (err) {
        console.error(err)
      }
    }

    loadLeaderboard()
  }, [submitted])

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!playerName.trim()) {
      setError("Please enter your name.")
      return
    }

    try {
      setSubmitting(true)
      setError("")

      await submitScore({
        playerName: playerName.trim(),
        score,
        totalQuestions: total,
        timeTaken,
      })

      setSubmitted(true)
    } catch (err) {
      console.error(err)
      setError("Unable to submit your score. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="w-full max-w-3xl py-10">
      <div className="text-center">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-violet-400">
          Quiz Complete
        </p>

        <h1 className="mt-4 text-5xl font-black text-white">
          {score} / {total}
        </h1>

        <p className="mt-3 text-lg text-slate-400">
          {percentage}% accuracy
        </p>

        <p className="mt-2 text-sm text-slate-500">
          Completed in {timeTaken} seconds
        </p>
      </div>

      {!submitted ? (
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-10 max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6"
        >
          <h2 className="font-bold text-white">
            Enter the leaderboard
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Add your name to save your score.
          </p>

          <input
            value={playerName}
            onChange={(event) => setPlayerName(event.target.value)}
            placeholder="Your name"
            maxLength={30}
            className="mt-5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-violet-500"
          />

          {error && (
            <p className="mt-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-4 w-full rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-500 disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Save Score"}
          </button>
        </form>
      ) : (
        <p className="mt-8 text-center text-sm font-medium text-emerald-400">
          ✓ Your score has been saved!
        </p>
      )}

      <Leaderboard scores={scores} />

<CategoryBreakdown
  questions={questions}
  answers={answers}
/>

<AnswerReview
  questions={questions}
  answers={answers}
/>

<div className="mt-8 text-center">
  <button
    onClick={onRestart}
    className="rounded-xl border border-slate-800 px-6 py-3 font-semibold text-slate-300 transition hover:bg-slate-900"
  >
    Try Again
  </button>
</div>
    </div>
  )
}

export default Results