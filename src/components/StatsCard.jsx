import React from 'react'
import Card from './ui/Card'

const StatsCard = ({ title, value, subtitle, icon: Icon, trend, color = 'primary' }) => {
  const colors = {
    primary: 'text-primary-600 bg-primary-100',
    accent: 'text-accent-600 bg-accent-100',
    orange: 'text-orange-600 bg-orange-100',
    blue: 'text-blue-600 bg-blue-100',
    green: 'text-green-600 bg-green-100',
  }

  return (
    <Card>
      <div className="flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-xs lg:text-sm font-medium text-text-secondary truncate">{title}</p>
          <p className="text-xl lg:text-2xl font-bold text-text-primary mt-1">{value}</p>
          {subtitle && (
            <p className="text-xs lg:text-sm text-text-secondary mt-1 truncate">{subtitle}</p>
          )}
          {trend && (
            <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium mt-2 ${
              trend.type === 'up' ? 'bg-green-100 text-green-800' :
              trend.type === 'down' ? 'bg-red-100 text-red-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {trend.value}
            </div>
          )}
        </div>
        {Icon && (
          <div className={`p-2 lg:p-3 rounded-lg ${colors[color]} flex-shrink-0 ml-3`}>
            <Icon className="w-5 h-5 lg:w-6 lg:h-6" />
          </div>
        )}
      </div>
    </Card>
  )
}

export default StatsCard