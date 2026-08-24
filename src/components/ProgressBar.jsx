function ProgressBar({ current, total }) {
  const progress = ((current + 1) / total) * 100

  return (
    <div className="mb-10 w-full max-w-3xl">
      <div className="mb-3 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-300">
          Question {current + 1} of {total}
        </span>

        <span className="text-slate-500">
          {Math.round(progress)}%
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-violet-500 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

export default ProgressBar