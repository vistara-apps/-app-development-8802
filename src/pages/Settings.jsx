import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useSubscription } from '../contexts/SubscriptionContext'
import { Bell, CreditCard, User, Shield } from 'lucide-react'

export default function Settings() {
  const { user } = useAuth()
  const { currentSubscription } = useSubscription()
  const [notifications, setNotifications] = useState({
    usageAlerts: true,
    billingUpdates: true,
    weeklyReports: false,
    promotionalEmails: false
  })

  const handleNotificationChange = (key, value) => {
    setNotifications(prev => ({
      ...prev,
      [key]: value
    }))
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Settings</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settings Navigation */}
        <div className="lg:col-span-1">
          <div className="card p-6">
            <h2 className="font-medium mb-4">Settings</h2>
            <nav className="space-y-2">
              <a href="#profile" className="flex items-center space-x-3 px-3 py-2 rounded-md bg-primary text-white">
                <User className="w-4 h-4" />
                <span>Profile</span>
              </a>
              <a href="#billing" className="flex items-center space-x-3 px-3 py-2 rounded-md text-muted-foreground hover:bg-accent">
                <CreditCard className="w-4 h-4" />
                <span>Billing</span>
              </a>
              <a href="#notifications" className="flex items-center space-x-3 px-3 py-2 rounded-md text-muted-foreground hover:bg-accent">
                <Bell className="w-4 h-4" />
                <span>Notifications</span>
              </a>
              <a href="#security" className="flex items-center space-x-3 px-3 py-2 rounded-md text-muted-foreground hover:bg-accent">
                <Shield className="w-4 h-4" />
                <span>Security</span>
              </a>
            </nav>
          </div>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Settings */}
          <div id="profile" className="card p-6">
            <h3 className="text-lg font-medium mb-4">Profile Information</h3>
            <div className="space-y-4">
              <div>
                <label className="label">Email Address</label>
                <input
                  type="email"
                  value={user?.email || ''}
                  className="input mt-1"
                  disabled
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Contact support to change your email address
                </p>
              </div>
              <div>
                <label className="label">User ID</label>
                <input
                  type="text"
                  value={user?.userId || ''}
                  className="input mt-1"
                  disabled
                />
              </div>
              <div>
                <label className="label">Stripe Customer ID</label>
                <input
                  type="text"
                  value={user?.stripeCustomerId || ''}
                  className="input mt-1"
                  disabled
                />
              </div>
            </div>
          </div>

          {/* Billing Settings */}
          <div id="billing" className="card p-6">
            <h3 className="text-lg font-medium mb-4">Billing Information</h3>
            {currentSubscription ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Current Plan</label>
                    <div className="text-lg font-medium">{currentSubscription.plan.name}</div>
                  </div>
                  <div>
                    <label className="label">Monthly Cost</label>
                    <div className="text-lg font-medium">${currentSubscription.plan.basePrice}</div>
                  </div>
                </div>
                <div>
                  <label className="label">Billing Cycle</label>
                  <p className="text-sm text-muted-foreground">
                    Your next billing date is on {new Date(currentSubscription.currentPeriodEnd).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex space-x-3">
                  <button className="btn-outline">Update Payment Method</button>
                  <button className="btn-outline">Download Invoices</button>
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground">No active subscription found.</p>
            )}
          </div>

          {/* Notification Settings */}
          <div id="notifications" className="card p-6">
            <h3 className="text-lg font-medium mb-4">Notification Preferences</h3>
            <div className="space-y-4">
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">
                      {key === 'usageAlerts' && 'Usage Alerts'}
                      {key === 'billingUpdates' && 'Billing Updates'}
                      {key === 'weeklyReports' && 'Weekly Reports'}
                      {key === 'promotionalEmails' && 'Promotional Emails'}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {key === 'usageAlerts' && 'Get notified when approaching usage limits'}
                      {key === 'billingUpdates' && 'Receive billing and payment confirmations'}
                      {key === 'weeklyReports' && 'Weekly usage summary reports'}
                      {key === 'promotionalEmails' && 'Product updates and special offers'}
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={(e) => handleNotificationChange(key, e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-secondary peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Security Settings */}
          <div id="security" className="card p-6">
            <h3 className="text-lg font-medium mb-4">Security Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="label">Change Password</label>
                <div className="flex space-x-3 mt-1">
                  <input
                    type="password"
                    placeholder="Current password"
                    className="input flex-1"
                  />
                  <input
                    type="password"
                    placeholder="New password"
                    className="input flex-1"
                  />
                </div>
                <button className="btn-primary mt-2">Update Password</button>
              </div>
              <div>
                <label className="label">Two-Factor Authentication</label>
                <p className="text-sm text-muted-foreground mb-2">
                  Add an extra layer of security to your account
                </p>
                <button className="btn-outline">Enable 2FA</button>
              </div>
              <div>
                <label className="label">API Keys</label>
                <p className="text-sm text-muted-foreground mb-2">
                  Manage API keys for integrations
                </p>
                <button className="btn-outline">Manage API Keys</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}