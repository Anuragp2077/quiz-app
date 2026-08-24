function Results({ score, total, onRestart }) {
  const percentage = Math.round((score / total) * 100)

  let message = "Keep practicing!"

  if (percentage >= 80) {
    message = "Excellent work! 🎉"
  } else if (percentage >= 60) {
    message = "Good job! Keep it up."
  }

  return (
    <div className="w-full max-w-xl text-center">
      <p className="text-sm font-medium uppercase tracking-[0.3em] text-violet-400">
        Quiz Complete
      </p>

      <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
        {score} / {total}
      </h1>

      <p className="mt-4 text-xl font-semibold text-slate-200">
        {message}
      </p>

      <p className="mt-2 text-slate-400">
        You answered {score} out of {total} questions correctly.
      </p>

      <div className="mx-auto mt-8 h-3 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-violet-500 transition-all duration-1000"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="mt-3 text-sm text-slate-500">
        Accuracy: {percentage}%
      </p>

      <button
        onClick={onRestart}
        className="mt-8 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-500"
      >
        Try Again
      </button>
    </div>
  )
}

export default Results