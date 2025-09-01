import React from 'react'
import { CheckCircle2, Circle, Flame, Calendar, Settings } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'

const HabitCard = ({ habit, onComplete, onEdit }) => {
  const { name, category, streak, completedToday, frequency } = habit

  return (
    <Card className="hover:shadow-lg transition-shadow group">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <button
            onClick={() => onComplete(habit.id)}
            className={`mt-1 transition-colors flex-shrink-0 ${
              completedToday 
                ? 'text-accent-500 hover:text-accent-600' 
                : 'text-gray-300 hover:text-accent-500'
            }`}
          >
            {completedToday ? (
              <CheckCircle2 className="w-5 h-5 lg:w-6 lg:h-6" />
            ) : (
              <Circle className="w-5 h-5 lg:w-6 lg:h-6" />
            )}
          </button>
          
          <div className="min-w-0 flex-1">
            <h3 className={`font-medium text-sm lg:text-base ${completedToday ? 'line-through text-text-secondary' : 'text-text-primary'} truncate`}>
              {name}
            </h3>
            <p className="text-xs lg:text-sm text-text-secondary truncate">{category}</p>
            
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2">
              <div className="flex items-center gap-1">
                <Flame className="w-3 h-3 lg:w-4 lg:h-4 text-orange-500 flex-shrink-0" />
                <span className="text-xs lg:text-sm font-medium">{streak} day streak</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3 lg:w-4 lg:h-4 text-blue-500 flex-shrink-0" />
                <span className="text-xs lg:text-sm text-text-secondary capitalize">{frequency}</span>
              </div>
            </div>
          </div>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => onEdit(habit)}
          className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 ml-2 p-2 lg:p-2"
        >
          <Settings className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  )
}

export default HabitCard