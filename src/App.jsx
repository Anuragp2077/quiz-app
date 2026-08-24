function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="text-center">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-violet-400">
          ACM-W Recruitment
        </p>

        <h1 className="text-5xl font-bold tracking-tight">
          ACM-W Quiz
        </h1>

        <p className="mt-4 max-w-lg text-slate-400">
          Test your knowledge of ACM and the fundamentals of
          Artificial Intelligence.
        </p>

        <button className="mt-8 rounded-xl bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-500">
          Start Quiz →
        </button>
      </div>
    </main>
  )
}

export default App