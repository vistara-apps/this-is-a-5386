import React, { useState } from 'react'
import { Bell, Smartphone, Mail, Shield, User, Moon, Sun } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useNotifications } from '../context/NotificationContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'

const Settings = () => {
  const { user, updateSubscription } = useAuth()
  const { pushEnabled, requestNotificationPermission } = useNotifications()
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+1 (555) 123-4567'
  })
  const [notifications, setNotifications] = useState({
    pushEnabled: pushEnabled,
    smsEnabled: true,
    emailEnabled: true,
    reminderTime: '09:00'
  })
  const [theme, setTheme] = useState('light')

  const handleNotificationToggle = async (type) => {
    if (type === 'pushEnabled' && !notifications.pushEnabled) {
      const granted = await requestNotificationPermission()
      if (granted) {
        setNotifications(prev => ({ ...prev, pushEnabled: true }))
      }
    } else {
      setNotifications(prev => ({ ...prev, [type]: !prev[type] }))
    }
  }

  const subscriptionOptions = [
    { value: 'free', label: 'Free Plan' },
    { value: 'pro', label: 'Pro Plan - $5/month' },
    { value: 'premium', label: 'Premium Plan - $10/month' }
  ]

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary">Manage your account and preferences</p>
      </div>

      {/* Profile Settings */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <User className="w-5 h-5 text-primary-600" />
          <h2 className="text-lg font-semibold text-text-primary">Profile</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            value={profile.name}
            onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
          />
          <Input
            label="Email"
            type="email"
            value={profile.email}
            onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
          />
          <Input
            label="Phone Number"
            value={profile.phone}
            onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
          />
          <Select
            label="Subscription Plan"
            value={user?.subscription || 'free'}
            onChange={(e) => updateSubscription(e.target.value)}
            options={subscriptionOptions}
          />
        </div>
        
        <div className="flex justify-end mt-6">
          <Button>Save Changes</Button>
        </div>
      </Card>

      {/* Notification Settings */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <Bell className="w-5 h-5 text-primary-600" />
          <h2 className="text-lg font-semibold text-text-primary">Notifications</h2>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-medium text-text-primary">Push Notifications</p>
                <p className="text-sm text-text-secondary">Receive habit reminders in your browser</p>
              </div>
            </div>
            <button
              onClick={() => handleNotificationToggle('pushEnabled')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.pushEnabled ? 'bg-primary-500' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notifications.pushEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <Smartphone className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-medium text-text-primary">SMS Notifications</p>
                <p className="text-sm text-text-secondary">Get reminders via text message</p>
              </div>
            </div>
            <button
              onClick={() => handleNotificationToggle('smsEnabled')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.smsEnabled ? 'bg-primary-500' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notifications.smsEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-medium text-text-primary">Email Notifications</p>
                <p className="text-sm text-text-secondary">Weekly progress reports and insights</p>
              </div>
            </div>
            <button
              onClick={() => handleNotificationToggle('emailEnabled')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.emailEnabled ? 'bg-primary-500' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notifications.emailEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg">
            <label className="block text-sm font-medium text-text-primary mb-2">
              Default Reminder Time
            </label>
            <input
              type="time"
              value={notifications.reminderTime}
              onChange={(e) => setNotifications(prev => ({ ...prev, reminderTime: e.target.value }))}
              className="block w-32 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        </div>
      </Card>

      {/* Appearance */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <Sun className="w-5 h-5 text-primary-600" />
          <h2 className="text-lg font-semibold text-text-primary">Appearance</h2>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Theme
            </label>
            <div className="flex gap-3">
              {['light', 'dark', 'auto'].map((themeOption) => (
                <button
                  key={themeOption}
                  onClick={() => setTheme(themeOption)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                    theme === themeOption
                      ? 'border-primary-500 bg-primary-50 text-primary-600'
                      : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {themeOption === 'light' && <Sun className="w-4 h-4" />}
                  {themeOption === 'dark' && <Moon className="w-4 h-4" />}
                  {themeOption === 'auto' && <Shield className="w-4 h-4" />}
                  {themeOption.charAt(0).toUpperCase() + themeOption.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Privacy & Security */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-5 h-5 text-primary-600" />
          <h2 className="text-lg font-semibold text-text-primary">Privacy & Security</h2>
        </div>
        
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium text-text-primary mb-2">Data Export</h3>
            <p className="text-sm text-text-secondary mb-3">
              Download all your habit data and analytics in JSON format
            </p>
            <Button variant="outline" size="sm">Export Data</Button>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium text-text-primary mb-2">Delete Account</h3>
            <p className="text-sm text-text-secondary mb-3">
              Permanently delete your account and all associated data
            </p>
            <Button variant="danger" size="sm">Delete Account</Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Settings