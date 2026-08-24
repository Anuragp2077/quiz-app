import { useEffect, useState } from "react"
import QuizCard from "./components/QuizCard"
import ProgressBar from "./components/ProgressBar"
import Results from "./components/Results"
import { useQuiz } from "./hooks/useQuiz"
import { fallbackQuestions } from "./data/fallbackQuestions"
import { getQuestions } from "./services/questionService"
import Timer from "./components/Timer"

function App() {
  const [quizStarted, setQuizStarted] = useState(false)
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [usingFallback, setUsingFallback] = useState(false)

  useEffect(() => {
    async function loadQuestions() {
      try {
        const data = await getQuestions()

        if (!data || data.length === 0) {
          throw new Error("No questions found")
        }

        setQuestions(data)
      } catch (error) {
        console.error("Failed to load questions:", error)
        setQuestions(
          [...fallbackQuestions]
          .sort(() => Math.random() - 0.5)
          .slice(0, 10)
        )
        setUsingFallback(true)
      } finally {
        setLoading(false)
      }
    }

    loadQuestions()
  }, [])

  const {
    currentQuestion,
    question,
    answers,
    score,
    quizCompleted,
    selectAnswer,
    nextQuestion,
    previousQuestion,
    restartQuiz,
    timeRemaining,
    timeTaken,
    startQuiz,
  } = useQuiz(questions)

  const handleStart = () => {
    startQuiz()
    setQuizStarted(true)
  }

  const handleRestart = () => {
    restartQuiz()
    setQuizStarted(false)
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-violet-500" />

          <p className="mt-5 text-slate-400">
            Loading questions...
          </p>
        </div>
      </main>
    )
  }

  if (!questions.length) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold">
            Unable to load quiz
          </h1>

          <p className="mt-3 text-slate-400">
            Please try refreshing the page.
          </p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {!quizStarted ? (
        <section className="flex min-h-screen items-center justify-center px-6">
          <div className="w-full max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-violet-400">
              ACM-W Recruitment
            </p>

            <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-6xl">
              ACM-W Quiz
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
              Test your knowledge of ACM, computing fundamentals,
              and the basics of Artificial Intelligence.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
              <span className="rounded-full border border-slate-800 bg-slate-900 px-4 py-2 text-slate-300">
                {questions.length} Questions
              </span>

              <span className="rounded-full border border-slate-800 bg-slate-900 px-4 py-2 text-slate-300">
                ACM + AI
              </span>

              <span className="rounded-full border border-slate-800 bg-slate-900 px-4 py-2 text-slate-300">
                Multiple Choice
              </span>
            </div>

            {usingFallback && (
              <p className="mt-5 text-xs text-amber-400">
                Using offline question set.
              </p>
            )}

            <button
              onClick={handleStart}
              className="mt-10 rounded-2xl bg-violet-600 px-8 py-4 text-lg font-bold transition hover:-translate-y-0.5 hover:bg-violet-500"
            >
              Start Quiz →
            </button>
          </div>
        </section>
      ) : quizCompleted ? (
        <section className="flex min-h-screen items-center justify-center px-6">
          <Results
            score={score}
            total={questions.length}
            timeTaken={timeTaken}
            questions={questions}
            answers={answers}
            onRestart={handleRestart}
          />
        </section>
      ) : (
        <section className="flex min-h-screen justify-center px-6 py-12 sm:py-20">
          <div className="w-full max-w-3xl">
            <div className="mb-10 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet-400">
                  ACM-W Quiz
                </p>

                <h1 className="mt-1 text-xl font-bold">
                  Test Your Knowledge
                </h1>
              </div>

              <div className="flex items-center gap-3">
              <Timer seconds={timeRemaining} />

                <div className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 text-sm text-slate-400">
                  {currentQuestion + 1} / {questions.length}
                </div>
              </div>
                </div>

            <ProgressBar
              current={currentQuestion}
              total={questions.length}
            />

            <QuizCard
              question={question}
              selectedAnswer={answers[question.id]}
              onSelectAnswer={selectAnswer}
              onNext={nextQuestion}
              onPrevious={previousQuestion}
              isFirstQuestion={currentQuestion === 0}
              isLastQuestion={
                currentQuestion === questions.length - 1
              }
            />
          </div>
        </section>
      )}
    </main>
  )
}

export default App