import React, { useState } from 'react'
import { useSubscription } from '../contexts/SubscriptionContext'
import { format } from 'date-fns'
import { 
  Activity, 
  TrendingUp, 
  AlertCircle, 
  Download,
  Calendar,
  Zap
} from 'lucide-react'
import UsageChart from '../components/UsageChart'

export default function Usage() {
  const { currentSubscription, usageData, calculateOverageInfo, updateUsage } = useSubscription()
  const [testTokens, setTestTokens] = useState(1000)

  if (!currentSubscription) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-semibold">Usage Analytics</h1>
        <div className="card p-8 text-center">
          <p className="text-muted-foreground">
            No active subscription found. Please select a plan to view usage analytics.
          </p>
        </div>
      </div>
    )
  }

  const overageInfo = calculateOverageInfo()

  const handleTestUsage = () => {
    updateUsage(testTokens)
    alert(`Added ${testTokens} tokens to your usage!`)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold">Usage Analytics</h1>
        <div className="flex items-center space-x-3">
          <button className="btn-outline flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          <select className="input w-auto">
            <option>Last 30 days</option>
            <option>Last 7 days</option>
            <option>This month</option>
            <option>Last month</option>
          </select>
        </div>
      </div>

      {/* Current Usage Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium">Current Usage</h3>
            <Zap className="w-5 h-5 text-primary" />
          </div>
          <div className="text-2xl font-bold">
            {currentSubscription.usageConsumed.toLocaleString()}
          </div>
          <div className="text-sm text-muted-foreground">
            of {currentSubscription.plan.tokenAllowance.toLocaleString()} tokens
          </div>
          <div className="mt-3">
            <div className="w-full bg-secondary rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all ${
                  overageInfo?.isOverLimit ? 'bg-destructive' : 
                  overageInfo?.isNearLimit ? 'bg-amber-500' : 'bg-accent'
                }`}
                style={{ width: `${Math.min(100, overageInfo?.usagePercentage || 0)}%` }}
              />
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {overageInfo?.usagePercentage.toFixed(1)}% used
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium">Overage Status</h3>
            <AlertCircle className={`w-5 h-5 ${
              overageInfo?.isOverLimit ? 'text-destructive' : 'text-muted-foreground'
            }`} />
          </div>
          <div className="text-2xl font-bold">
            {overageInfo?.overage.toLocaleString() || '0'}
          </div>
          <div className="text-sm text-muted-foreground">tokens over limit</div>
          {overageInfo?.isOverLimit && (
            <div className="mt-2 text-sm text-destructive">
              Additional charge: ${overageInfo.totalOverageCost.toFixed(2)}
            </div>
          )}
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium">Remaining</h3>
            <TrendingUp className="w-5 h-5 text-accent" />
          </div>
          <div className="text-2xl font-bold">
            {overageInfo?.remaining.toLocaleString() || '0'}
          </div>
          <div className="text-sm text-muted-foreground">tokens left</div>
          <div className="mt-2 text-xs text-muted-foreground">
            Resets on {format(new Date(currentSubscription.currentPeriodEnd), 'MMM dd, yyyy')}
          </div>
        </div>
      </div>

      {/* Usage Chart */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-medium">Daily Usage Trends</h2>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>Last 30 days</span>
          </div>
        </div>
        <UsageChart data={usageData} />
      </div>

      {/* Test Usage Section */}
      <div className="card p-6">
        <h3 className="text-lg font-medium mb-4">Test Usage Tracking</h3>
        <p className="text-muted-foreground text-sm mb-4">
          Simulate token usage to test overage billing and notifications.
        </p>
        <div className="flex items-center space-x-4">
          <div>
            <label className="label">Tokens to Add</label>
            <input
              type="number"
              value={testTokens}
              onChange={(e) => setTestTokens(parseInt(e.target.value) || 0)}
              className="input w-32 mt-1"
              min="1"
              max="10000"
            />
          </div>
          <button 
            onClick={handleTestUsage}
            className="btn-primary mt-6"
          >
            Add Usage
          </button>
        </div>
      </div>

      {/* Usage History Table */}
      <div className="card p-6">
        <h3 className="text-lg font-medium mb-4">Recent Usage History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 font-medium">Date</th>
                <th className="text-right py-3 font-medium">Tokens Used</th>
                <th className="text-right py-3 font-medium">Cost</th>
                <th className="text-center py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {usageData.slice(-10).reverse().map((record, index) => (
                <tr key={index}>
                  <td className="py-3">{format(new Date(record.date), 'MMM dd, yyyy')}</td>
                  <td className="text-right py-3">{record.tokens.toLocaleString()}</td>
                  <td className="text-right py-3">${record.cost.toFixed(2)}</td>
                  <td className="text-center py-3">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Processed
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}