import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Target, 
  BarChart3, 
  Settings, 
  Crown,
  Brain
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Habits', href: '/habits', icon: Target },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Settings', href: '/settings', icon: Settings },
  { name: 'Upgrade', href: '/pricing', icon: Crown },
]

const Sidebar = () => {
  const location = useLocation()

  return (
    <div className="w-64 bg-surface shadow-lg border-r border-gray-200 h-full">
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-6 border-b border-gray-200">
          <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-text-primary">Wellness Tracker</h1>
            <p className="text-xs text-text-secondary">Smart habit tracking</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-50 text-primary-600 border-r-2 border-primary-500'
                    : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'text-primary-600' : ''}`} />
                {item.name}
                {item.name === 'Upgrade' && (
                  <span className="ml-auto bg-accent-100 text-accent-600 text-xs px-2 py-0.5 rounded-full">
                    Pro
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="px-4 py-4 border-t border-gray-200">
          <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg p-4 text-white text-sm">
            <p className="font-medium">Upgrade to Pro</p>
            <p className="text-xs opacity-90 mt-1">Unlock AI-powered insights</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar