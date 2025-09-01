import React, { createContext, useContext, useState, useEffect } from 'react'

const NotificationContext = createContext({})

export const useNotifications = () => {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider')
  }
  return context
}

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([])
  const [pushEnabled, setPushEnabled] = useState(false)

  useEffect(() => {
    // Check if push notifications are supported and enabled
    if ('Notification' in window) {
      setPushEnabled(Notification.permission === 'granted')
    }
  }, [])

  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission()
      setPushEnabled(permission === 'granted')
      return permission === 'granted'
    }
    return false
  }

  const sendNotification = (title, options = {}) => {
    if (pushEnabled && 'Notification' in window) {
      new Notification(title, {
        icon: '/vite.svg',
        badge: '/vite.svg',
        ...options
      })
    }

    // Add to internal notifications
    const notification = {
      id: Date.now().toString(),
      title,
      message: options.body || '',
      type: options.type || 'info',
      timestamp: new Date().toISOString(),
      read: false
    }

    setNotifications(prev => [notification, ...prev])
  }

  const markAsRead = (notificationId) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    )
  }

  const clearNotifications = () => {
    setNotifications([])
  }

  const value = {
    notifications,
    pushEnabled,
    requestNotificationPermission,
    sendNotification,
    markAsRead,
    clearNotifications
  }

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  )
}