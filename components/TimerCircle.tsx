'use client'

interface TimerCircleProps {
  progress: number // 0 to 1
  isRunning: boolean
  isBreakMode: boolean
  timeDisplay: string
  sessions: number
  currentMode: 'work' | 'break'
}

export default function TimerCircle({
  progress,
  isRunning,
  isBreakMode,
  timeDisplay,
  sessions,
  currentMode,
}: TimerCircleProps) {
  const radius = 140
  const strokeWidth = 8
  const normalizedRadius = radius - strokeWidth / 2
  const circumference = normalizedRadius * 2 * Math.PI
  const strokeDashoffset = circumference * (1 - progress)

  const strokeColor = isBreakMode ? '#4ade80' : '#e94560'
  const glowColor = isBreakMode ? 'rgba(74, 222, 128, 0.5)' : 'rgba(233, 69, 96, 0.5)'

  return (
    <div className={`relative ${isRunning ? 'animate-timer-pulse' : ''}`}>
      <svg
        width={radius * 2}
        height={radius * 2}
        className="transform -rotate-90"
        style={{
          filter: isRunning ? `drop-shadow(0 0 30px ${glowColor})` : 'none',
        }}
      >
        {/* Background circle */}
        <circle
          stroke="rgba(255, 255, 255, 0.1)"
          fill="transparent"
          strokeWidth={strokeWidth}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        {/* Progress circle */}
        <circle
          stroke={strokeColor}
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          className="transition-all duration-1000 ease-linear"
        />
      </svg>

      {/* Time display */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="text-6xl font-light tracking-wider text-white"
          style={{ fontFamily: 'SF Mono, Monaco, monospace' }}
        >
          {timeDisplay}
        </span>
        <span className="mt-2 text-sm uppercase tracking-widest text-white/60">
          {currentMode === 'work' ? 'Focus Time' : 'Break Time'}
        </span>
        <span className="mt-4 text-xs text-white/40">
          Sessions: {sessions}
        </span>
      </div>
    </div>
  )
}
