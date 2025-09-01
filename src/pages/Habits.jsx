import React, { useState } from 'react'
import { Plus, Search, Filter, Edit, Trash2 } from 'lucide-react'
import { useHabits } from '../context/HabitContext'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import HabitCard from '../components/HabitCard'

const AddHabitModal = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    frequency: 'daily',
    reminderType: 'push'
  })

  const categories = [
    { value: 'health', label: 'Health & Fitness' },
    { value: 'mindfulness', label: 'Mindfulness' },
    { value: 'productivity', label: 'Productivity' },
    { value: 'learning', label: 'Learning' },
    { value: 'social', label: 'Social' },
    { value: 'creativity', label: 'Creativity' }
  ]

  const frequencies = [
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'custom', label: 'Custom' }
  ]

  const reminderTypes = [
    { value: 'push', label: 'Push Notification' },
    { value: 'sms', label: 'SMS' },
    { value: 'both', label: 'Both' }
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.name && formData.category) {
      onAdd(formData)
      setFormData({ name: '', category: '', frequency: 'daily', reminderType: 'push' })
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Add New Habit</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Habit Name"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            placeholder="e.g., Drink 8 glasses of water"
            required
          />

          <Select
            label="Category"
            value={formData.category}
            onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
            options={categories}
            required
          />

          <Select
            label="Frequency"
            value={formData.frequency}
            onChange={(e) => setFormData(prev => ({ ...prev, frequency: e.target.value }))}
            options={frequencies}
          />

          <Select
            label="Reminder Type"
            value={formData.reminderType}
            onChange={(e) => setFormData(prev => ({ ...prev, reminderType: e.target.value }))}
            options={reminderTypes}
          />

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              Create Habit
            </Button>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

const Habits = () => {
  const { habits, addHabit, completeHabit, deleteHabit } = useHabits()
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('')

  const categories = [
    { value: '', label: 'All Categories' },
    { value: 'health', label: 'Health & Fitness' },
    { value: 'mindfulness', label: 'Mindfulness' },
    { value: 'productivity', label: 'Productivity' },
    { value: 'learning', label: 'Learning' },
    { value: 'social', label: 'Social' },
    { value: 'creativity', label: 'Creativity' }
  ]

  const filteredHabits = habits.filter(habit => {
    const matchesSearch = habit.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = !filterCategory || habit.category.toLowerCase() === filterCategory
    return matchesSearch && matchesCategory
  })

  const activeHabits = filteredHabits.filter(h => h.isActive)
  const inactiveHabits = filteredHabits.filter(h => !h.isActive)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">My Habits</h1>
          <p className="text-text-secondary">Manage and track your daily habits</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Add Habit
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search habits..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
          <Select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            options={categories}
            className="sm:w-48"
          />
        </div>
      </Card>

      {/* Active Habits */}
      <div>
        <h2 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
          Active Habits
          <span className="bg-primary-100 text-primary-600 text-sm px-2 py-1 rounded-full">
            {activeHabits.length}
          </span>
        </h2>
        
        {activeHabits.length === 0 ? (
          <Card className="text-center py-8">
            <p className="text-text-secondary">No active habits found.</p>
            <Button 
              onClick={() => setIsAddModalOpen(true)}
              className="mt-4 gap-2"
            >
              <Plus className="w-4 h-4" />
              Create Your First Habit
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeHabits.map((habit) => (
              <div key={habit.id} className="group relative">
                <HabitCard
                  habit={habit}
                  onComplete={completeHabit}
                  onEdit={() => {}}
                />
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                  <Button size="sm" variant="outline" className="p-1">
                    <Edit className="w-3 h-3" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="p-1 text-red-500 hover:bg-red-50"
                    onClick={() => deleteHabit(habit.id)}
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Inactive Habits */}
      {inactiveHabits.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
            Inactive Habits
            <span className="bg-gray-100 text-gray-600 text-sm px-2 py-1 rounded-full">
              {inactiveHabits.length}
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {inactiveHabits.map((habit) => (
              <div key={habit.id} className="opacity-60">
                <HabitCard
                  habit={habit}
                  onComplete={() => {}}
                  onEdit={() => {}}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Habit Modal */}
      <AddHabitModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={addHabit}
      />
    </div>
  )
}

export default Habits