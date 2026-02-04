'use client'

interface ControlsProps {
  isRunning: boolean
  onStart: () => void
  onReset: () => void
  isBreakMode: boolean
}

export default function Controls({
  isRunning,
  onStart,
  onReset,
  isBreakMode,
}: ControlsProps) {
  const primaryColor = isBreakMode ? 'bg-break hover:bg-green-400' : 'bg-pomodoro hover:bg-red-400'
  const primaryTextColor = isBreakMode ? 'text-gray-900' : 'text-white'

  return (
    <div className="flex gap-4">
      <button
        onClick={onStart}
        className={`
          ${primaryColor} ${primaryTextColor}
          px-8 py-3 rounded-full text-lg font-semibold
          transition-all duration-300 ease-out
          hover:scale-105 active:scale-95
          shadow-lg
          ${isBreakMode ? 'shadow-break/30' : 'shadow-pomodoro/30'}
        `}
      >
        {isRunning ? 'Pause' : 'Start'}
      </button>
      <button
        onClick={onReset}
        className="
          bg-white/10 text-white/70
          px-8 py-3 rounded-full text-lg font-semibold
          transition-all duration-300 ease-out
          hover:bg-white/20 hover:text-white
          hover:scale-105 active:scale-95
        "
      >
        Reset
      </button>
    </div>
  )
}
