function Leaderboard({ scores }) {
  if (!scores || scores.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center">
        <div className="text-3xl">🏆</div>

        <h2 className="mt-3 font-bold text-white">
          Leaderboard
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          No scores yet. Be the first to set a score!
        </p>
      </div>
    )
  }

  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
      {/* Header */}
      <div className="border-b border-slate-800 px-6 py-5">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🏆</span>

          <div>
            <h2 className="font-bold text-white">
              Leaderboard
            </h2>

            <p className="text-sm text-slate-500">
              Top quiz scores
            </p>
          </div>
        </div>
      </div>

      {/* Scores */}
      <div className="divide-y divide-slate-800">
        {scores.map((entry, index) => (
          <div
            key={entry.id}
            className="flex items-center justify-between px-6 py-4 transition hover:bg-slate-800/50"
          >
            <div className="flex min-w-0 items-center gap-4">
              {/* Rank */}
              <div className="flex h-8 w-8 shrink-0 items-center justify-center">
                {index === 0 ? (
                  <span className="text-xl">🥇</span>
                ) : index === 1 ? (
                  <span className="text-xl">🥈</span>
                ) : index === 2 ? (
                  <span className="text-xl">🥉</span>
                ) : (
                  <span className="text-sm font-bold text-slate-500">
                    #{index + 1}
                  </span>
                )}
              </div>

              {/* Name */}
              <span className="truncate font-medium text-slate-200">
                {entry.player_name}
              </span>
            </div>

            {/* Score */}
            <div className="ml-4 shrink-0 text-right">
              <span className="font-bold text-violet-400">
                {entry.score}/{entry.total_questions}
              </span>

              <p className="text-xs text-slate-600">
                {Math.round(
                  (entry.score / entry.total_questions) * 100
                )}
                %
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Leaderboard