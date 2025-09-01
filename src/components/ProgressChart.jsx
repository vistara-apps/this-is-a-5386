import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import Card from './ui/Card'

const ProgressChart = ({ data, title, type = 'line' }) => {
  return (
    <Card>
      <div className="mb-4">
        <h3 className="text-base lg:text-lg font-semibold text-text-primary">{title}</h3>
      </div>
      
      <div className="h-48 lg:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              stroke="#666"
              fontSize={10}
              tick={{ fontSize: 10 }}
            />
            <YAxis 
              stroke="#666"
              fontSize={10}
              tick={{ fontSize: 10 }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                fontSize: '11px'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="hsl(220 80% 50%)" 
              strokeWidth={2}
              dot={{ fill: 'hsl(220 80% 50%)', strokeWidth: 2, r: 3 }}
              activeDot={{ r: 5, stroke: 'hsl(220 80% 50%)', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

export default ProgressChart