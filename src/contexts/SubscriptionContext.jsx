import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

const SubscriptionContext = createContext({})

export const useSubscription = () => {
  const context = useContext(SubscriptionContext)
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider')
  }
  return context
}

export const SubscriptionProvider = ({ children }) => {
  const { user } = useAuth()
  const [subscriptions, setSubscriptions] = useState([])
  const [plans, setPlans] = useState([])
  const [currentSubscription, setCurrentSubscription] = useState(null)
  const [usageData, setUsageData] = useState([])
  const [loading, setLoading] = useState(true)

  // Mock subscription plans
  const mockPlans = [
    {
      planId: 'starter',
      name: 'Starter',
      basePrice: 29,
      tokenAllowance: 10000,
      overageRate: 0.01,
      overageMarginPercent: 20,
      usageCap: 50000,
      features: ['10K tokens/month', 'Basic support', 'Email alerts']
    },
    {
      planId: 'pro',
      name: 'Professional',
      basePrice: 79,
      tokenAllowance: 50000,
      overageRate: 0.008,
      overageMarginPercent: 25,
      usageCap: 200000,
      features: ['50K tokens/month', 'Priority support', 'Advanced analytics', 'Custom alerts']
    },
    {
      planId: 'enterprise',
      name: 'Enterprise',
      basePrice: 199,
      tokenAllowance: 200000,
      overageRate: 0.005,
      overageMarginPercent: 30,
      usageCap: 1000000,
      features: ['200K tokens/month', '24/7 support', 'Custom integrations', 'Dedicated account manager']
    }
  ]

  // Mock usage data
  const generateMockUsageData = () => {
    const data = []
    const now = new Date()
    for (let i = 29; i >= 0; i--) {
      const date = new Date(now)
      date.setDate(date.getDate() - i)
      data.push({
        date: date.toISOString().split('T')[0],
        tokens: Math.floor(Math.random() * 2000) + 500,
        cost: (Math.floor(Math.random() * 2000) + 500) * 0.01
      })
    }
    return data
  }

  useEffect(() => {
    if (user) {
      // Initialize mock data
      setPlans(mockPlans)
      
      // Check if user has existing subscription
      const existingSubscription = localStorage.getItem(`subscription_${user.userId}`)
      if (existingSubscription) {
        const sub = JSON.parse(existingSubscription)
        setCurrentSubscription(sub)
        setSubscriptions([sub])
      }
      
      setUsageData(generateMockUsageData())
      setLoading(false)
    }
  }, [user])

  const createSubscription = async (planId) => {
    const plan = plans.find(p => p.planId === planId)
    if (!plan) return { success: false, error: 'Plan not found' }

    const newSubscription = {
      subscriptionId: 'sub_' + Math.random().toString(36).substr(2, 9),
      userId: user.userId,
      planId: planId,
      stripeSubscriptionId: 'stripe_sub_' + Math.random().toString(36).substr(2, 9),
      status: 'active',
      currentPeriodStart: new Date().toISOString(),
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      usageConsumed: Math.floor(Math.random() * plan.tokenAllowance * 0.3),
      plan: plan
    }

    localStorage.setItem(`subscription_${user.userId}`, JSON.stringify(newSubscription))
    setCurrentSubscription(newSubscription)
    setSubscriptions([newSubscription])

    return { success: true, subscription: newSubscription }
  }

  const updateUsage = (tokensUsed) => {
    if (currentSubscription) {
      const updated = {
        ...currentSubscription,
        usageConsumed: currentSubscription.usageConsumed + tokensUsed
      }
      setCurrentSubscription(updated)
      localStorage.setItem(`subscription_${user.userId}`, JSON.stringify(updated))
    }
  }

  const calculateOverageInfo = () => {
    if (!currentSubscription) return null

    const { usageConsumed, plan } = currentSubscription
    const overage = Math.max(0, usageConsumed - plan.tokenAllowance)
    const overageCost = overage * plan.overageRate
    const marginCost = overageCost * (plan.overageMarginPercent / 100)
    
    return {
      overage,
      overageCost,
      marginCost,
      totalOverageCost: overageCost + marginCost,
      usagePercentage: (usageConsumed / plan.tokenAllowance) * 100,
      remaining: Math.max(0, plan.tokenAllowance - usageConsumed),
      isOverLimit: usageConsumed > plan.tokenAllowance,
      isNearLimit: usageConsumed > plan.tokenAllowance * 0.8
    }
  }

  const value = {
    subscriptions,
    plans,
    currentSubscription,
    usageData,
    loading,
    createSubscription,
    updateUsage,
    calculateOverageInfo
  }

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  )
}