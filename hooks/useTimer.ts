'use client'

import { useState, useEffect, useCallback, useRef } from 'react'

export type TimerMode = 'work' | 'break'

interface TimerState {
  remainingSeconds: number
  totalSeconds: number
  isRunning: boolean
  sessions: number
  currentMode: TimerMode
}

interface UseTimerReturn extends TimerState {
  start: () => void
  reset: () => void
  setMode: (mode: TimerMode, minutes: number) => void
  formatTime: (seconds: number) => string
}

export function useTimer(initialMinutes: number = 25): UseTimerReturn {
  const [remainingSeconds, setRemainingSeconds] = useState(initialMinutes * 60)
  const [totalSeconds, setTotalSeconds] = useState(initialMinutes * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [sessions, setSessions] = useState(0)
  const [currentMode, setCurrentMode] = useState<TimerMode>('work')

  const audioContextRef = useRef<AudioContext | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const playSound = useCallback(() => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
      }

      const ctx = audioContextRef.current
      const oscillator = ctx.createOscillator()
      const gainNode = ctx.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(ctx.destination)

      oscillator.frequency.setValueAtTime(800, ctx.currentTime)
      oscillator.frequency.setValueAtTime(600, ctx.currentTime + 0.1)
      oscillator.frequency.setValueAtTime(800, ctx.currentTime + 0.2)

      gainNode.gain.setValueAtTime(0.3, ctx.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5)

      oscillator.start(ctx.currentTime)
      oscillator.stop(ctx.currentTime + 0.5)
    } catch (e) {
      console.log('Audio not available:', e)
    }
  }, [])

  const showNotification = useCallback((title: string, body: string) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, { body, icon: '/favicon.ico' })
    }
  }, [])

  const formatTime = useCallback((seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }, [])

  const start = useCallback(() => {
    setIsRunning(prev => !prev)
  }, [])

  const reset = useCallback(() => {
    setIsRunning(false)
    setRemainingSeconds(totalSeconds)
  }, [totalSeconds])

  const setMode = useCallback((mode: TimerMode, minutes: number) => {
    setCurrentMode(mode)
    setTotalSeconds(minutes * 60)
    setRemainingSeconds(minutes * 60)
    setIsRunning(false)
  }, [])

  // Timer countdown effect
  useEffect(() => {
    if (isRunning && remainingSeconds > 0) {
      intervalRef.current = setInterval(() => {
        setRemainingSeconds(prev => {
          if (prev <= 1) {
            setIsRunning(false)
            playSound()

            if (currentMode === 'work') {
              setSessions(s => s + 1)
              showNotification('Pomodoro Complete!', 'Time for a break!')
            } else {
              showNotification('Break Over!', 'Ready to focus?')
            }

            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning, currentMode, playSound, showNotification])

  // Update page title
  useEffect(() => {
    const modeLabel = currentMode === 'work' ? 'Work' : 'Break'
    document.title = `${formatTime(remainingSeconds)} - ${modeLabel} | Pomodoro`
  }, [remainingSeconds, currentMode, formatTime])

  return {
    remainingSeconds,
    totalSeconds,
    isRunning,
    sessions,
    currentMode,
    start,
    reset,
    setMode,
    formatTime,
  }
}
