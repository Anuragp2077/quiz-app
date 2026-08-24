function CategoryBreakdown({ questions, answers }) {
  const categories = {}

  questions.forEach((question) => {
    if (!categories[question.category]) {
      categories[question.category] = {
        correct: 0,
        total: 0,
      }
    }

    categories[question.category].total += 1

    if (answers[question.id] === question.correctAnswer) {
      categories[question.category].correct += 1
    }
  })

  return (
    <div className="mt-8">
      <div className="mb-5">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet-400">
          Performance
        </p>

        <h2 className="mt-1 text-2xl font-bold text-white">
          Category Breakdown
        </h2>
      </div>

      <div className="space-y-5">
        {Object.entries(categories).map(
          ([category, result]) => {
            const percentage = Math.round(
              (result.correct / result.total) * 100
            )

            return (
              <div key={category}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-300">
                    {category}
                  </span>

                  <span className="text-slate-500">
                    {result.correct} / {result.total}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-violet-500 transition-all duration-1000"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            )
          }
        )}
      </div>
    </div>
  )
}

export default CategoryBreakdown