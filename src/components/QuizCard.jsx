function QuizCard({
  question,
  selectedAnswer,
  onSelectAnswer,
  onNext,
  onPrevious,
  isFirstQuestion,
  isLastQuestion,
}) {
  if (!question) {
    return null
  }

  return (
    <div className="w-full max-w-3xl">
      {/* Question header */}
      <div className="mb-6 flex items-center justify-between">
        <span className="rounded-full bg-violet-500/10 px-3 py-1 text-sm font-medium text-violet-400">
          {question.category}
        </span>

        <span className="text-sm text-slate-400">
          Select one answer
        </span>
      </div>

      {/* Question */}
      <h2 className="text-2xl font-bold leading-relaxed text-white sm:text-3xl">
        {question.question}
      </h2>

      {/* Options */}
      <div className="mt-8 space-y-3">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index

          return (
            <button
              key={option}
              onClick={() => onSelectAnswer(index)}
              className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
                isSelected
                  ? "border-violet-500 bg-violet-500/10"
                  : "border-slate-800 bg-slate-900 hover:border-slate-700 hover:bg-slate-800"
              }`}
            >
              {/* Option letter */}
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-sm font-bold ${
                  isSelected
                    ? "border-violet-500 bg-violet-500 text-white"
                    : "border-slate-700 text-slate-400 group-hover:border-slate-600"
                }`}
              >
                {String.fromCharCode(65 + index)}
              </span>

              <span
                className={`font-medium ${
                  isSelected ? "text-white" : "text-slate-300"
                }`}
              >
                {option}
              </span>
            </button>
          )
        })}
      </div>

      {/* Navigation */}
      <div className="mt-8 flex items-center justify-between">
        <button
          onClick={onPrevious}
          disabled={isFirstQuestion}
          className="rounded-xl border border-slate-800 px-5 py-3 font-medium text-slate-300 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-30"
        >
          ← Previous
        </button>

        <button
          onClick={onNext}
          disabled={selectedAnswer === undefined}
          className="rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isLastQuestion ? "Finish Quiz" : "Next →"}
        </button>
      </div>
    </div>
  )
}

export default QuizCard