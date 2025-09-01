import React from 'react'
import { CheckCircle2, Circle, Flame, Calendar, Settings } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'

const HabitCard = ({ habit, onComplete, onEdit }) => {
  const { name, category, streak, completedToday, frequency } = habit

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <button
            onClick={() => onComplete(habit.id)}
            className={`mt-1 transition-colors ${
              completedToday 
                ? 'text-accent-500 hover:text-accent-600' 
                : 'text-gray-300 hover:text-accent-500'
            }`}
          >
            {completedToday ? (
              <CheckCircle2 className="w-6 h-6" />
            ) : (
              <Circle className="w-6 h-6" />
            )}
          </button>
          
          <div className="flex-1">
            <h3 className={`font-medium ${completedToday ? 'line-through text-text-secondary' : 'text-text-primary'}`}>
              {name}
            </h3>
            <p className="text-sm text-text-secondary">{category}</p>
            
            <div className="flex items-center gap-4 mt-2">
              <div className="flex items-center gap-1">
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="text-sm font-medium">{streak} day streak</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-blue-500" />
                <span className="text-sm text-text-secondary capitalize">{frequency}</span>
              </div>
            </div>
          </div>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => onEdit(habit)}
          className="opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Settings className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  )
}

export default HabitCard