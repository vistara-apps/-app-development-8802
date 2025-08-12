import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { format } from 'date-fns'

export default function UsageChart({ data }) {
  const formatDate = (dateStr) => {
    return format(new Date(dateStr), 'MMM dd')
  }

  const formatTooltip = (value, name) => {
    if (name === 'tokens') {
      return [value.toLocaleString(), 'Tokens Used']
    }
    if (name === 'cost') {
      return [`$${value.toFixed(2)}`, 'Cost']
    }
    return [value, name]
  }

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="date" 
            tickFormatter={formatDate}
            tick={{ fontSize: 12, fill: '#6b7280' }}
          />
          <YAxis 
            tick={{ fontSize: 12, fill: '#6b7280' }}
            tickFormatter={(value) => value.toLocaleString()}
          />
          <Tooltip 
            formatter={formatTooltip}
            labelFormatter={(label) => format(new Date(label), 'MMM dd, yyyy')}
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 12px hsla(0 0% 70%/0.08)'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="tokens" 
            stroke="hsl(210, 40%, 45%)" 
            strokeWidth={2}
            dot={{ fill: 'hsl(210, 40%, 45%)', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, fill: 'hsl(210, 40%, 45%)' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}