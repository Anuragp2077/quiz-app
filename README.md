# 🧠 ACM-W Quiz App

An interactive quiz application built around ACM and ACM-W, designed to test knowledge across computing, artificial intelligence, algorithms, programming, web development, databases, networking, and cybersecurity.

The application randomly selects 10 questions from a larger question bank for every quiz attempt and provides instant results, performance analysis, answer explanations, and a persistent leaderboard.

## 🚀 Live Demo

**[Play the Quiz](https://quiz-app-4861-nine.vercel.app/)**

---

## ✨ Features

- 🎯 Randomly selects 10 questions from the question bank
- 🔀 Randomizes question order for every attempt
- 🔀 Randomizes answer options while preserving the correct answer
- ⏱️ Countdown timer for the quiz
- 📊 Real-time score tracking
- 🏆 Persistent leaderboard powered by Supabase
- 📈 Category-wise performance breakdown
- 📝 Detailed answer review after completing the quiz
- 💡 Explanations for quiz answers
- 🔄 Restart and retake the quiz
- 📱 Responsive design for desktop and mobile
- ⚡ Loading and error states
- 🛡️ Supabase Row Level Security (RLS)
- 🌐 Deployed using Vercel

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React** | Frontend UI and application logic |
| **Vite** | Development server and production build |
| **Tailwind CSS** | Styling and responsive UI |
| **Supabase** | Database and leaderboard |
| **JavaScript** | Application logic |
| **ESLint** | Code quality and linting |
| **Vercel** | Deployment and hosting |
| **Git & GitHub** | Version control |

---

## 🎮 How It Works

### 1. Start the Quiz

The user enters a display name and starts the quiz.

### 2. Question Selection

The application retrieves the question bank from Supabase and randomly selects **10 questions**.

Each question contains:

- Question text
- Four answer options
- Correct answer
- Category
- Explanation

### 3. Quiz Session

The user answers each question while the countdown timer runs.

The application tracks:

- Current question
- Selected answers
- Correct answers
- Score
- Remaining time

### 4. Results

After completing the quiz, the user receives:

- Final score
- Accuracy
- Time taken
- Category-wise performance
- Detailed answer review
- Explanations

### 5. Leaderboard

The final score is submitted to Supabase and displayed on the leaderboard.

---

## 🗂️ Question Categories

The question bank covers multiple areas of computing, including:

- ACM
- ACM-W
- Artificial Intelligence
- Machine Learning
- Algorithms
- Data Structures
- Programming
- Computer Fundamentals
- Web Development
- Databases
- Networking
- Cybersecurity
- Software Development

The question bank can be expanded without changing the quiz logic.

---

## 🏗️ Project Structure

```text
quiz-app/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── AnswerReview.jsx
│   │   ├── CategoryBreakdown.jsx
│   │   ├── Leaderboard.jsx
│   │   └── ...
│   │
│   ├── services/
│   │   ├── supabase.js
│   │   └── questionService.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── ...
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
