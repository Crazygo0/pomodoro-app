'use client'

import { TimerMode } from '@/hooks/useTimer'

interface ModeOption {
  mode: TimerMode
  minutes: number
  label: string
}

const modeOptions: ModeOption[] = [
  { mode: 'work', minutes: 25, label: '25 min' },
  { mode: 'work', minutes: 45, label: '45 min' },
  { mode: 'break', minutes: 5, label: 'Break 5' },
  { mode: 'break', minutes: 15, label: 'Break 15' },
]

interface ModeButtonsProps {
  activeMode: TimerMode
  activeMinutes: number
  onModeChange: (mode: TimerMode, minutes: number) => void
}

export default function ModeButtons({
  activeMode,
  activeMinutes,
  onModeChange,
}: ModeButtonsProps) {
  const isActive = (option: ModeOption) =>
    option.mode === activeMode &&
    option.minutes === activeMinutes / 60

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {modeOptions.map((option) => (
        <button
          key={`${option.mode}-${option.minutes}`}
          onClick={() => onModeChange(option.mode, option.minutes)}
          className={`
            px-4 py-2 rounded-full text-sm font-medium
            transition-all duration-300 ease-out
            ${
              isActive(option)
                ? option.mode === 'work'
                  ? 'bg-pomodoro text-white shadow-lg shadow-pomodoro/30'
                  : 'bg-break text-gray-900 shadow-lg shadow-break/30'
                : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
            }
          `}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
