import React from 'react'

export default function StatCard({ title, value, subtitle, icon: Icon, trend }) {
  return (
    <div className="card p-6">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-muted-foreground text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
          {subtitle && (
            <p className="text-muted-foreground text-sm mt-1">{subtitle}</p>
          )}
          {trend !== undefined && (
            <div className="flex items-center mt-2">
              <div className={`text-xs px-2 py-1 rounded-full ${
                trend >= 80 ? 'bg-red-100 text-red-600' :
                trend >= 60 ? 'bg-amber-100 text-amber-600' :
                'bg-green-100 text-green-600'
              }`}>
                {trend.toFixed(1)}%
              </div>
            </div>
          )}
        </div>
        {Icon && (
          <div className="ml-4">
            <Icon className="w-8 h-8 text-primary" />
          </div>
        )}
      </div>
    </div>
  )
}