'use client'

import { useEffect, useCallback } from 'react'
import { useTimer } from '@/hooks/useTimer'
import TimerCircle from './TimerCircle'
import ModeButtons from './ModeButtons'
import Controls from './Controls'

export default function PomodoroTimer() {
  const {
    remainingSeconds,
    totalSeconds,
    isRunning,
    sessions,
    currentMode,
    start,
    reset,
    setMode,
    formatTime,
  } = useTimer(25)

  const progress = 1 - remainingSeconds / totalSeconds
  const isBreakMode = currentMode === 'break'

  // Request notification permission on mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [])

  // Keyboard shortcuts
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.code === 'Space' && !e.repeat) {
        e.preventDefault()
        start()
      } else if (e.code === 'KeyR' && !e.repeat) {
        e.preventDefault()
        reset()
      }
    },
    [start, reset]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  return (
    <div
      className={`
        min-h-screen w-full
        flex flex-col items-center justify-center
        transition-all duration-700 ease-out
        ${isBreakMode
          ? 'bg-gradient-to-br from-break-dark via-break-darker to-gray-900'
          : 'bg-gradient-to-br from-pomodoro-dark via-pomodoro-darker to-gray-900'
        }
      `}
    >
      <div className="flex flex-col items-center gap-8 p-8">
        {/* Timer Circle */}
        <TimerCircle
          progress={progress}
          isRunning={isRunning}
          isBreakMode={isBreakMode}
          timeDisplay={formatTime(remainingSeconds)}
          sessions={sessions}
          currentMode={currentMode}
        />

        {/* Mode Buttons */}
        <ModeButtons
          activeMode={currentMode}
          activeMinutes={totalSeconds}
          onModeChange={setMode}
        />

        {/* Controls */}
        <Controls
          isRunning={isRunning}
          onStart={start}
          onReset={reset}
          isBreakMode={isBreakMode}
        />

        {/* Keyboard shortcuts hint */}
        <div className="mt-4 text-xs text-white/30 text-center">
          <p>Press <kbd className="px-1.5 py-0.5 bg-white/10 rounded">Space</kbd> to start/pause</p>
          <p className="mt-1">Press <kbd className="px-1.5 py-0.5 bg-white/10 rounded">R</kbd> to reset</p>
        </div>
      </div>
    </div>
  )
}
