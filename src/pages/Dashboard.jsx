import React from 'react'
import { useSubscription } from '../contexts/SubscriptionContext'
import { Link } from 'react-router-dom'
import { 
  TrendingUp, 
  AlertTriangle, 
  CreditCard, 
  Zap,
  ArrowRight
} from 'lucide-react'
import UsageChart from '../components/UsageChart'
import StatCard from '../components/StatCard'

export default function Dashboard() {
  const { currentSubscription, usageData, calculateOverageInfo } = useSubscription()

  if (!currentSubscription) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-semibold">Dashboard</h1>
        <div className="card p-8 text-center">
          <h2 className="text-xl font-medium mb-4">Welcome to StripeSubscriptionSuite</h2>
          <p className="text-muted-foreground mb-6">
            Get started by selecting a subscription plan that fits your needs.
          </p>
          <Link to="/plans" className="btn-primary">
            View Plans
          </Link>
        </div>
      </div>
    )
  }

  const overageInfo = calculateOverageInfo()
  const totalUsage = usageData.reduce((sum, day) => sum + day.tokens, 0)
  const totalCost = usageData.reduce((sum, day) => sum + day.cost, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold">Dashboard</h1>
        <div className="text-sm text-muted-foreground">
          Current Plan: <span className="font-medium text-foreground">{currentSubscription.plan.name}</span>
        </div>
      </div>

      {/* Alert Banner */}
      {overageInfo?.isNearLimit && (
        <div className="bg-amber-50 border border-amber-200 rounded-md p-4 flex items-center space-x-3">
          <AlertTriangle className="w-5 h-5 text-amber-600" />
          <div className="flex-1">
            <p className="text-amber-800 font-medium">
              {overageInfo.isOverLimit ? 'Usage Limit Exceeded' : 'Approaching Usage Limit'}
            </p>
            <p className="text-amber-700 text-sm">
              {overageInfo.isOverLimit 
                ? `You've used ${overageInfo.overage.toLocaleString()} tokens over your limit. Additional charges apply.`
                : `You've used ${overageInfo.usagePercentage.toFixed(1)}% of your monthly allowance.`
              }
            </p>
          </div>
          <Link to="/usage" className="text-amber-600 hover:text-amber-700">
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Tokens Used"
          value={currentSubscription.usageConsumed.toLocaleString()}
          subtitle={`of ${currentSubscription.plan.tokenAllowance.toLocaleString()}`}
          icon={Zap}
          trend={overageInfo?.usagePercentage}
        />
        <StatCard
          title="Monthly Cost"
          value={`$${currentSubscription.plan.basePrice}`}
          subtitle={overageInfo?.totalOverageCost > 0 ? `+$${overageInfo.totalOverageCost.toFixed(2)} overage` : 'Base plan'}
          icon={CreditCard}
        />
        <StatCard
          title="30-Day Usage"
          value={totalUsage.toLocaleString()}
          subtitle="tokens"
          icon={TrendingUp}
        />
        <StatCard
          title="Remaining Tokens"
          value={overageInfo?.remaining.toLocaleString() || '0'}
          subtitle="this period"
          icon={Zap}
          trend={100 - (overageInfo?.usagePercentage || 0)}
        />
      </div>

      {/* Usage Chart */}
      <div className="card p-6">
        <h2 className="text-xl font-medium mb-4">Usage Trends</h2>
        <UsageChart data={usageData} />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-medium mb-3">Current Plan Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Plan:</span>
              <span>{currentSubscription.plan.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Monthly Allowance:</span>
              <span>{currentSubscription.plan.tokenAllowance.toLocaleString()} tokens</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Overage Rate:</span>
              <span>${currentSubscription.plan.overageRate}/token</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Usage Cap:</span>
              <span>{currentSubscription.plan.usageCap.toLocaleString()} tokens</span>
            </div>
          </div>
          <Link to="/plans" className="btn-outline w-full mt-4">
            View All Plans
          </Link>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-medium mb-3">Usage Summary</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Usage Progress</span>
              <span className="text-sm font-medium">{overageInfo?.usagePercentage.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-secondary rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all ${
                  overageInfo?.isOverLimit ? 'bg-destructive' : 
                  overageInfo?.isNearLimit ? 'bg-amber-500' : 'bg-accent'
                }`}
                style={{ width: `${Math.min(100, overageInfo?.usagePercentage || 0)}%` }}
              />
            </div>
            {overageInfo?.isOverLimit && (
              <div className="text-sm text-destructive">
                Overage: {overageInfo.overage.toLocaleString()} tokens
                (${overageInfo.totalOverageCost.toFixed(2)})
              </div>
            )}
          </div>
          <Link to="/usage" className="btn-outline w-full mt-4">
            View Detailed Usage
          </Link>
        </div>
      </div>
    </div>
  )
}