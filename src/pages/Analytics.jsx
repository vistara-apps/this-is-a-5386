import React, { useState } from 'react'
import { Calendar, TrendingUp, Target, Award } from 'lucide-react'
import { useHabits } from '../context/HabitContext'
import Card from '../components/ui/Card'
import StatsCard from '../components/StatsCard'
import ProgressChart from '../components/ProgressChart'

const Analytics = () => {
  const { habits, getHabitStats } = useHabits()
  const [selectedPeriod, setSelectedPeriod] = useState('week')
  
  const stats = getHabitStats()

  // Mock data for different periods
  const weeklyData = [
    { date: 'Mon', value: 85 },
    { date: 'Tue', value: 90 },
    { date: 'Wed', value: 78 },
    { date: 'Thu', value: 95 },
    { date: 'Fri', value: 88 },
    { date: 'Sat', value: 92 },
    { date: 'Sun', value: 87 },
  ]

  const monthlyData = [
    { date: 'Week 1', value: 88 },
    { date: 'Week 2', value: 92 },
    { date: 'Week 3', value: 85 },
    { date: 'Week 4', value: 90 },
  ]

  const habitBreakdown = habits.map(habit => ({
    name: habit.name,
    streak: habit.streak,
    completionRate: Math.floor(Math.random() * 40) + 60, // Mock completion rate
    category: habit.category
  })).sort((a, b) => b.streak - a.streak)

  const chartData = selectedPeriod === 'week' ? weeklyData : monthlyData

  return (
    <div className="space-y-4 lg:space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-xl lg:text-2xl font-bold text-text-primary">Analytics</h1>
        <p className="text-sm lg:text-base text-text-secondary">Track your progress and insights</p>
      </div>

      {/* Period Selector */}
      <div className="flex gap-2">
        {['week', 'month'].map((period) => (
          <button
            key={period}
            onClick={() => setSelectedPeriod(period)}
            className={`px-3 lg:px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedPeriod === period
                ? 'bg-primary-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {period.charAt(0).toUpperCase() + period.slice(1)}
          </button>
        ))}
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatsCard
          title="Weekly Average"
          value={`${Math.round(chartData.reduce((sum, d) => sum + d.value, 0) / chartData.length)}%`}
          subtitle="completion rate"
          icon={TrendingUp}
          color="primary"
          trend={{
            type: 'up',
            value: '+5.2%'
          }}
        />
        <StatsCard
          title="Best Streak"
          value={Math.max(...habits.map(h => h.streak))}
          subtitle="days in a row"
          icon={Award}
          color="orange"
        />
        <StatsCard
          title="Consistency Score"
          value="87%"
          subtitle="across all habits"
          icon={Target}
          color="accent"
          trend={{
            type: 'up',
            value: '+12%'
          }}
        />
        <StatsCard
          title="Active Days"
          value="24"
          subtitle="this month"
          icon={Calendar}
          color="blue"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        <ProgressChart
          title={`${selectedPeriod.charAt(0).toUpperCase() + selectedPeriod.slice(1)}ly Progress`}
          data={chartData}
        />
        
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Habit Performance</h3>
          <div className="space-y-3">
            {habitBreakdown.slice(0, 5).map((habit, index) => (
              <div key={habit.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-text-primary truncate">{habit.name}</p>
                  <p className="text-sm text-text-secondary truncate">{habit.category}</p>
                </div>
                <div className="text-right ml-2">
                  <p className="font-medium text-text-primary">{habit.streak} days</p>
                  <p className="text-sm text-text-secondary">{habit.completionRate}% rate</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Key Insights</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-text-primary">Strong Morning Routine</p>
                <p className="text-sm text-text-secondary">
                  Your completion rate is 23% higher before 10 AM
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-text-primary">Weekend Challenge</p>
                <p className="text-sm text-text-secondary">
                  Consider adjusting weekend reminders for better consistency
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-text-primary">Mindfulness Growth</p>
                <p className="text-sm text-text-secondary">
                  Your meditation streak has improved by 200% this month
                </p>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Goal Progress</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-text-primary">30-Day Streak Goal</span>
                <span className="text-sm text-text-secondary">12/30 days</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-primary-500 h-2 rounded-full" style={{ width: '40%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-text-primary">90% Consistency</span>
                <span className="text-sm text-text-secondary">87/90%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-accent-500 h-2 rounded-full" style={{ width: '97%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-text-primary">5 Active Habits</span>
                <span className="text-sm text-text-secondary">3/5 habits</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Analytics