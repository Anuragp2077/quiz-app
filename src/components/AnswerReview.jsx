function AnswerReview({ questions, answers }) {
  return (
    <div className="mt-10">
      <div className="mb-5">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet-400">
          Review
        </p>

        <h2 className="mt-1 text-2xl font-bold text-white">
          Your Answers
        </h2>
      </div>

      <div className="space-y-4">
        {questions.map((question, index) => {
          const userAnswer = answers[question.id]
          const isCorrect =
            userAnswer === question.correctAnswer

          return (
            <div
              key={question.id}
              className={`rounded-2xl border p-5 ${
                isCorrect
                  ? "border-emerald-500/20 bg-emerald-500/5"
                  : "border-red-500/20 bg-red-500/5"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                    isCorrect
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {isCorrect ? "✓" : "✕"}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      Question {index + 1}
                    </span>

                    <span className="rounded-full bg-slate-800 px-2 py-1 text-xs text-slate-400">
                      {question.category}
                    </span>
                  </div>

                  <h3 className="mt-2 font-semibold leading-relaxed text-white">
                    {question.question}
                  </h3>

                  <div className="mt-4 space-y-2 text-sm">
                    <p className="text-slate-400">
                      <span className="font-medium text-slate-300">
                        Your answer:
                      </span>{" "}
                      {userAnswer !== undefined
                        ? question.options[userAnswer]
                        : "Not answered"}
                    </p>

                    {!isCorrect && (
                      <p className="text-slate-400">
                        <span className="font-medium text-emerald-400">
                          Correct answer:
                        </span>{" "}
                        {question.options[question.correctAnswer]}
                      </p>
                    )}
                  </div>

                  {question.explanation && (
                    <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Explanation
                      </p>

                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {question.explanation}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default AnswerReview