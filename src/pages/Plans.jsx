import React from 'react'
import { useSubscription } from '../contexts/SubscriptionContext'
import { Check, Zap } from 'lucide-react'

export default function Plans() {
  const { plans, currentSubscription, createSubscription } = useSubscription()

  const handleSelectPlan = async (planId) => {
    const result = await createSubscription(planId)
    if (result.success) {
      alert('Subscription created successfully!')
    } else {
      alert(`Error: ${result.error}`)
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-semibold">Choose Your Plan</h1>
        <p className="text-muted-foreground mt-2">
          Select the perfect plan for your usage-based billing needs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const isCurrentPlan = currentSubscription?.planId === plan.planId
          const isPopular = plan.planId === 'pro'
          
          return (
            <div 
              key={plan.planId} 
              className={`card p-6 relative ${
                isPopular ? 'ring-2 ring-primary' : ''
              }`}
            >
              {isPopular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <div className="mt-2">
                  <span className="text-3xl font-bold">${plan.basePrice}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-muted-foreground text-sm mt-1">
                  {plan.tokenAllowance.toLocaleString()} tokens included
                </p>
              </div>

              <div className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Overage Rate:</span>
                  <span>${plan.overageRate}/token</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Overage Margin:</span>
                  <span>{plan.overageMarginPercent}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Usage Cap:</span>
                  <span>{plan.usageCap.toLocaleString()} tokens</span>
                </div>
              </div>

              {isCurrentPlan ? (
                <button className="btn-secondary w-full" disabled>
                  Current Plan
                </button>
              ) : (
                <button 
                  onClick={() => handleSelectPlan(plan.planId)}
                  className={`w-full ${
                    isPopular ? 'btn-primary' : 'btn-outline'
                  }`}
                >
                  {currentSubscription ? 'Switch to Plan' : 'Get Started'}
                </button>
              )}
            </div>
          )
        })}
      </div>

      {/* Plan Comparison */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold mb-4">Plan Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 font-medium">Feature</th>
                {plans.map(plan => (
                  <th key={plan.planId} className="text-center py-3 font-medium">
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr>
                <td className="py-3 text-muted-foreground">Monthly Price</td>
                {plans.map(plan => (
                  <td key={plan.planId} className="text-center py-3 font-medium">
                    ${plan.basePrice}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 text-muted-foreground">Token Allowance</td>
                {plans.map(plan => (
                  <td key={plan.planId} className="text-center py-3">
                    {plan.tokenAllowance.toLocaleString()}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 text-muted-foreground">Overage Rate</td>
                {plans.map(plan => (
                  <td key={plan.planId} className="text-center py-3">
                    ${plan.overageRate}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 text-muted-foreground">Usage Cap</td>
                {plans.map(plan => (
                  <td key={plan.planId} className="text-center py-3">
                    {plan.usageCap.toLocaleString()}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}