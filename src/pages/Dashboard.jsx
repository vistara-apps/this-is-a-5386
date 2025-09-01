import React, { useState, useEffect } from 'react'
import { Target, Flame, Calendar, TrendingUp, Plus, Brain } from 'lucide-react'
import { useHabits } from '../context/HabitContext'
import { useAuth } from '../context/AuthContext'
import { useNotifications } from '../context/NotificationContext'
import StatsCard from '../components/StatsCard'
import HabitCard from '../components/HabitCard'
import ProgressChart from '../components/ProgressChart'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

// Mock AI service
const generateAIInsight = async (habits, stats) => {
  // Simulate AI analysis
  const insights = [
    "Your morning meditation streak is impressive! Consider adding an evening reflection habit to bookend your day.",
    "You're completing 85% of your habits consistently. Try adding one small habit to maintain momentum.",
    "Your water intake habit has the longest streak. Use this success pattern for your other habits.",
    "Consider setting reminders 30 minutes earlier - your completion rate is highest in the morning.",
  ]
  
  return insights[Math.floor(Math.random() * insights.length)]
}

const Dashboard = () => {
  const { habits, completeHabit, getHabitStats } = useHabits()
  const { user } = useAuth()
  const { sendNotification } = useNotifications()
  const [aiInsight, setAiInsight] = useState('')
  const [loadingInsight, setLoadingInsight] = useState(false)

  const stats = getHabitStats()
  
  // Mock progress data
  const progressData = [
    { date: 'Mon', value: 85 },
    { date: 'Tue', value: 90 },
    { date: 'Wed', value: 78 },
    { date: 'Thu', value: 95 },
    { date: 'Fri', value: 88 },
    { date: 'Sat', value: 92 },
    { date: 'Sun', value: 87 },
  ]

  useEffect(() => {
    // Generate daily AI insight
    const generateInsight = async () => {
      setLoadingInsight(true)
      try {
        const insight = await generateAIInsight(habits, stats)
        setAiInsight(insight)
      } catch (error) {
        console.error('Failed to generate AI insight:', error)
      } finally {
        setLoadingInsight(false)
      }
    }

    if (habits.length > 0) {
      generateInsight()
    }
  }, [habits, stats])

  const handleCompleteHabit = (habitId) => {
    completeHabit(habitId)
    const habit = habits.find(h => h.id === habitId)
    if (habit) {
      sendNotification(
        'Habit Completed! 🎉',
        { 
          body: `Great job completing "${habit.name}"! Keep up the momentum.`,
          type: 'success'
        }
      )
    }
  }

  const incompletedHabits = habits.filter(h => h.isActive && !h.completedToday)
  const recentHabits = habits.slice(0, 6)

  return (
    <div className="space-y-4 lg:space-y-6 animate-fade-in">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg p-4 lg:p-6 text-white">
        <h1 className="text-xl lg:text-2xl font-bold">
          Welcome back, {user?.name || 'there'}! 👋
        </h1>
        <p className="opacity-90 mt-1 text-sm lg:text-base">
          Let's make today count with your personalized habit insights.
        </p>
      </div>

      {/* AI Insight Card */}
      {aiInsight && (
        <Card variant="highlighted" className="animate-slide-up">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-primary-100 rounded-lg flex-shrink-0">
              <Brain className="w-5 h-5 text-primary-600" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-medium text-text-primary mb-1">AI Insight</h3>
              <p className="text-sm lg:text-base text-text-secondary">
                {loadingInsight ? 'Analyzing your habits...' : aiInsight}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatsCard
          title="Active Habits"
          value={stats.activeHabits}
          subtitle="habits to complete"
          icon={Target}
          color="primary"
        />
        <StatsCard
          title="Completed Today"
          value={stats.completedToday}
          subtitle={`${stats.completionRate}% completion rate`}
          icon={Calendar}
          color="accent"
          trend={{
            type: stats.completionRate > 70 ? 'up' : 'down',
            value: `${stats.completionRate}%`
          }}
        />
        <StatsCard
          title="Avg. Streak"
          value={stats.avgStreak}
          subtitle="days consistency"
          icon={Flame}
          color="orange"
        />
        <StatsCard
          title="Total Habits"
          value={stats.totalHabits}
          subtitle="all time"
          icon={TrendingUp}
          color="blue"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        {/* Today's Habits */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <h2 className="text-lg lg:text-xl font-semibold text-text-primary">Today's Habits</h2>
            <Button size="sm" className="gap-2 w-full sm:w-auto">
              <Plus className="w-4 h-4" />
              Add Habit
            </Button>
          </div>

          {incompletedHabits.length === 0 ? (
            <Card className="text-center py-8">
              <div className="text-accent-500 mb-4">
                <Target className="w-12 h-12 mx-auto" />
              </div>
              <h3 className="font-medium text-text-primary mb-2">All done for today! 🎉</h3>
              <p className="text-sm lg:text-base text-text-secondary">
                You've completed all your habits. Great work!
              </p>
            </Card>
          ) : (
            <div className="space-y-3">
              {incompletedHabits.map((habit) => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  onComplete={handleCompleteHabit}
                  onEdit={() => {}}
                />
              ))}
            </div>
          )}
        </div>

        {/* Progress Chart */}
        <div>
          <ProgressChart
            title="Weekly Progress"
            data={progressData}
          />
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-lg lg:text-xl font-semibold text-text-primary mb-4">All Habits</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {recentHabits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onComplete={handleCompleteHabit}
              onEdit={() => {}}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard