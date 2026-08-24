import { useEffect, useMemo, useState } from "react"

export function useQuiz(questions) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(300)
  const [quizStartedAt, setQuizStartedAt] = useState(null)
  const [timeTaken, setTimeTaken] = useState(0)

  const question = questions[currentQuestion] ?? null

  useEffect(() => {
    if (!quizStartedAt || quizCompleted) {
      return
    }

    const timer = setInterval(() => {
      setTimeRemaining((previous) => {
        if (previous <= 1) {
          clearInterval(timer)
          setTimeTaken(300)
          setQuizCompleted(true)
          return 0
        }

        return previous - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [quizStartedAt, quizCompleted])

  const startQuiz = () => {
    setQuizStartedAt(Date.now())
    setTimeRemaining(300)
    setTimeTaken(0)
  }

  const selectAnswer = (answerIndex) => {
    if (!question) return

    setAnswers((previous) => ({
      ...previous,
      [question.id]: answerIndex,
    }))
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((previous) => previous + 1)
    } else {
      finishQuiz()
    }
  }

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1)
    }
  }

  const finishQuiz = () => {
    if (quizStartedAt) {
      const elapsed = Math.floor(
        (Date.now() - quizStartedAt) / 1000
      )

      setTimeTaken(Math.min(elapsed, 300))
    }

    setQuizCompleted(true)
  }

  const score = useMemo(() => {
    return questions.reduce((total, current) => {
      return (
        total +
        (answers[current.id] === current.correctAnswer ? 1 : 0)
      )
    }, 0)
  }, [questions, answers])

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setAnswers({})
    setQuizCompleted(false)
    setTimeRemaining(300)
    setQuizStartedAt(null)
    setTimeTaken(0)
  }

  return {
    currentQuestion,
    question,
    answers,
    score,
    quizCompleted,
    timeRemaining,
    timeTaken,
    selectAnswer,
    nextQuestion,
    previousQuestion,
    restartQuiz,
    startQuiz,
    finishQuiz,
  }
}