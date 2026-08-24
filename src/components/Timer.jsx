function Timer({ seconds }) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`

  const isLowTime = seconds <= 60

  return (
    <div
      className={`rounded-xl border px-4 py-2 text-sm font-semibold ${
        isLowTime
          ? "border-red-500/30 bg-red-500/10 text-red-400"
          : "border-slate-800 bg-slate-900 text-slate-300"
      }`}
    >
      ⏱ {formattedTime}
    </div>
  )
}

export default Timer