import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

const HabitContext = createContext({})

export const useHabits = () => {
  const context = useContext(HabitContext)
  if (!context) {
    throw new Error('useHabits must be used within a HabitProvider')
  }
  return context
}

const defaultHabits = [
  {
    id: '1',
    name: 'Drink Water',
    category: 'Health',
    frequency: 'daily',
    reminderType: 'push',
    isActive: true,
    streak: 5,
    completedToday: true,
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Morning Meditation',
    category: 'Mindfulness',
    frequency: 'daily',
    reminderType: 'both',
    isActive: true,
    streak: 12,
    completedToday: false,
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Take a Walk',
    category: 'Exercise',
    frequency: 'daily',
    reminderType: 'sms',
    isActive: true,
    streak: 3,
    completedToday: true,
    createdAt: new Date().toISOString()
  }
]

export const HabitProvider = ({ children }) => {
  const { user } = useAuth()
  const [habits, setHabits] = useState([])
  const [progress, setProgress] = useState([])

  useEffect(() => {
    if (user) {
      const savedHabits = localStorage.getItem(`habits_${user.id}`)
      if (savedHabits) {
        setHabits(JSON.parse(savedHabits))
      } else {
        setHabits(defaultHabits)
        localStorage.setItem(`habits_${user.id}`, JSON.stringify(defaultHabits))
      }

      const savedProgress = localStorage.getItem(`progress_${user.id}`)
      if (savedProgress) {
        setProgress(JSON.parse(savedProgress))
      }
    }
  }, [user])

  const addHabit = (habitData) => {
    const newHabit = {
      id: Date.now().toString(),
      ...habitData,
      streak: 0,
      completedToday: false,
      isActive: true,
      createdAt: new Date().toISOString()
    }
    const updatedHabits = [...habits, newHabit]
    setHabits(updatedHabits)
    localStorage.setItem(`habits_${user.id}`, JSON.stringify(updatedHabits))
  }

  const updateHabit = (habitId, updates) => {
    const updatedHabits = habits.map(habit =>
      habit.id === habitId ? { ...habit, ...updates } : habit
    )
    setHabits(updatedHabits)
    localStorage.setItem(`habits_${user.id}`, JSON.stringify(updatedHabits))
  }

  const deleteHabit = (habitId) => {
    const updatedHabits = habits.filter(habit => habit.id !== habitId)
    setHabits(updatedHabits)
    localStorage.setItem(`habits_${user.id}`, JSON.stringify(updatedHabits))
  }

  const completeHabit = (habitId) => {
    const habit = habits.find(h => h.id === habitId)
    if (!habit || habit.completedToday) return

    // Update habit completion
    const updatedHabits = habits.map(h =>
      h.id === habitId
        ? { ...h, completedToday: true, streak: h.streak + 1 }
        : h
    )
    setHabits(updatedHabits)
    localStorage.setItem(`habits_${user.id}`, JSON.stringify(updatedHabits))

    // Add progress entry
    const progressEntry = {
      id: Date.now().toString(),
      habitId: habitId,
      timestamp: new Date().toISOString(),
      status: 'completed',
      notes: ''
    }
    const updatedProgress = [...progress, progressEntry]
    setProgress(updatedProgress)
    localStorage.setItem(`progress_${user.id}`, JSON.stringify(updatedProgress))
  }

  const getHabitStats = () => {
    const totalHabits = habits.length
    const activeHabits = habits.filter(h => h.isActive).length
    const completedToday = habits.filter(h => h.completedToday).length
    const avgStreak = habits.length > 0 
      ? Math.round(habits.reduce((sum, h) => sum + h.streak, 0) / habits.length)
      : 0

    return {
      totalHabits,
      activeHabits,
      completedToday,
      avgStreak,
      completionRate: activeHabits > 0 ? Math.round((completedToday / activeHabits) * 100) : 0
    }
  }

  const value = {
    habits,
    progress,
    addHabit,
    updateHabit,
    deleteHabit,
    completeHabit,
    getHabitStats
  }

  return (
    <HabitContext.Provider value={value}>
      {children}
    </HabitContext.Provider>
  )
}