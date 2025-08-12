import React, { useState } from 'react'
import { useSubscription } from '../contexts/SubscriptionContext'
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  Settings,
  Plus,
  Edit3,
  Trash2
} from 'lucide-react'

export default function AdminPanel() {
  const { plans } = useSubscription()
  const [activeTab, setActiveTab] = useState('overview')
  const [newPlan, setNewPlan] = useState({
    name: '',
    basePrice: '',
    tokenAllowance: '',
    overageRate: '',
    overageMarginPercent: '',
    usageCap: ''
  })

  const mockStats = {
    totalUsers: 1247,
    totalRevenue: 89420,
    activeSubscriptions: 892,
    averageUsage: 23456
  }

  const mockUsers = [
    { id: 1, email: 'user1@example.com', plan: 'Pro', usage: 45000, status: 'Active' },
    { id: 2, email: 'user2@example.com', plan: 'Starter', usage: 8500, status: 'Active' },
    { id: 3, email: 'user3@example.com', plan: 'Enterprise', usage: 125000, status: 'Overuse' }
  ]

  const handleCreatePlan = (e) => {
    e.preventDefault()
    console.log('Creating new plan:', newPlan)
    alert('Plan creation is a demo feature')
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Admin Panel</h1>

      {/* Admin Navigation */}
      <div className="border-b">
        <nav className="flex space-x-8">
          {[
            { id: 'overview', name: 'Overview', icon: TrendingUp },
            { id: 'users', name: 'Users', icon: Users },
            { id: 'plans', name: 'Plans', icon: Settings },
            { id: 'revenue', name: 'Revenue', icon: DollarSign }
          ].map(tab => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.name}</span>
              </button>
            )
          })}
        </nav>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Total Users</p>
                  <p className="text-2xl font-bold">{mockStats.totalUsers.toLocaleString()}</p>
                </div>
                <Users className="w-8 h-8 text-primary" />
              </div>
            </div>
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Total Revenue</p>
                  <p className="text-2xl font-bold">${mockStats.totalRevenue.toLocaleString()}</p>
                </div>
                <DollarSign className="w-8 h-8 text-accent" />
              </div>
            </div>
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Active Subscriptions</p>
                  <p className="text-2xl font-bold">{mockStats.activeSubscriptions.toLocaleString()}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
            </div>
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Avg Usage</p>
                  <p className="text-2xl font-bold">{mockStats.averageUsage.toLocaleString()}</p>
                </div>
                <Settings className="w-8 h-8 text-muted-foreground" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">User Management</h2>
            <div className="flex space-x-3">
              <input
                type="search"
                placeholder="Search users..."
                className="input w-64"
              />
              <button className="btn-outline">Export</button>
            </div>
          </div>
          
          <div className="card">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="text-left py-3 px-6 font-medium text-muted-foreground">User</th>
                    <th className="text-left py-3 px-6 font-medium text-muted-foreground">Plan</th>
                    <th className="text-left py-3 px-6 font-medium text-muted-foreground">Usage</th>
                    <th className="text-left py-3 px-6 font-medium text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-6 font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {mockUsers.map(user => (
                    <tr key={user.id}>
                      <td className="py-4 px-6">{user.email}</td>
                      <td className="py-4 px-6">{user.plan}</td>
                      <td className="py-4 px-6">{user.usage.toLocaleString()}</td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          user.status === 'Active' ? 'bg-green-100 text-green-800' :
                          user.status === 'Overuse' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex space-x-2">
                          <button className="text-primary hover:text-primary/80">
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button className="text-destructive hover:text-destructive/80">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Plans Tab */}
      {activeTab === 'plans' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Plan Management</h2>
            <button className="btn-primary flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Create Plan</span>
            </button>
          </div>

          {/* Existing Plans */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map(plan => (
              <div key={plan.planId} className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">{plan.name}</h3>
                  <div className="flex space-x-2">
                    <button className="text-primary hover:text-primary/80">
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button className="text-destructive hover:text-destructive/80">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Price:</span>
                    <span>${plan.basePrice}/mo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tokens:</span>
                    <span>{plan.tokenAllowance.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Overage:</span>
                    <span>${plan.overageRate}/token</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Margin:</span>
                    <span>{plan.overageMarginPercent}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Create New Plan Form */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4">Create New Plan</h3>
            <form onSubmit={handleCreatePlan} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label">Plan Name</label>
                <input
                  type="text"
                  value={newPlan.name}
                  onChange={(e) => setNewPlan({...newPlan, name: e.target.value})}
                  className="input mt-1"
                  placeholder="e.g., Business"
                />
              </div>
              <div>
                <label className="label">Base Price ($)</label>
                <input
                  type="number"
                  value={newPlan.basePrice}
                  onChange={(e) => setNewPlan({...newPlan, basePrice: e.target.value})}
                  className="input mt-1"
                  placeholder="99"
                />
              </div>
              <div>
                <label className="label">Token Allowance</label>
                <input
                  type="number"
                  value={newPlan.tokenAllowance}
                  onChange={(e) => setNewPlan({...newPlan, tokenAllowance: e.target.value})}
                  className="input mt-1"
                  placeholder="100000"
                />
              </div>
              <div>
                <label className="label">Overage Rate ($)</label>
                <input
                  type="number"
                  step="0.001"
                  value={newPlan.overageRate}
                  onChange={(e) => setNewPlan({...newPlan, overageRate: e.target.value})}
                  className="input mt-1"
                  placeholder="0.005"
                />
              </div>
              <div>
                <label className="label">Overage Margin (%)</label>
                <input
                  type="number"
                  value={newPlan.overageMarginPercent}
                  onChange={(e) => setNewPlan({...newPlan, overageMarginPercent: e.target.value})}
                  className="input mt-1"
                  placeholder="25"
                />
              </div>
              <div>
                <label className="label">Usage Cap</label>
                <input
                  type="number"
                  value={newPlan.usageCap}
                  onChange={(e) => setNewPlan({...newPlan, usageCap: e.target.value})}
                  className="input mt-1"
                  placeholder="500000"
                />
              </div>
              <div className="md:col-span-2">
                <button type="submit" className="btn-primary">
                  Create Plan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Revenue Tab */}
      {activeTab === 'revenue' && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Revenue Analytics</h2>
          <div className="card p-6">
            <p className="text-muted-foreground">
              Revenue analytics dashboard would include detailed financial reports,
              subscription metrics, and overage billing analysis.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}