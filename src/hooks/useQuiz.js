import { useMemo, useState } from "react"

export function useQuiz(questions) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [quizCompleted, setQuizCompleted] = useState(false)

  const question = questions[currentQuestion] ?? null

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
      setQuizCompleted(true)
    }
  }

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1)
    }
  }

  const score = useMemo(() => {
    return questions.reduce((total, question) => {
      return total + (
        answers[question.id] === question.correctAnswer ? 1 : 0
      )
    }, 0)
  }, [questions, answers])

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setAnswers({})
    setQuizCompleted(false)
  }

  return {
    currentQuestion,
    question,
    answers,
    score,
    quizCompleted,
    selectAnswer,
    nextQuestion,
    previousQuestion,
    restartQuiz,
  }
}