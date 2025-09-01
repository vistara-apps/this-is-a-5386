import React from 'react'
import { Check, Crown, Zap, Users } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

const PricingTier = ({ 
  name, 
  price, 
  description, 
  features, 
  isPopular, 
  isCurrentPlan,
  onSelect,
  icon: Icon 
}) => {
  return (
    <Card className={`relative ${isPopular ? 'ring-2 ring-primary-500' : ''}`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-medium">
            Most Popular
          </span>
        </div>
      )}
      
      <div className="text-center mb-6">
        <div className="flex justify-center mb-4">
          <div className={`p-3 rounded-lg ${isPopular ? 'bg-primary-100' : 'bg-gray-100'}`}>
            <Icon className={`w-6 h-6 ${isPopular ? 'text-primary-600' : 'text-gray-600'}`} />
          </div>
        </div>
        <h3 className="text-xl font-bold text-text-primary">{name}</h3>
        <p className="text-text-secondary text-sm mt-1">{description}</p>
        <div className="mt-4">
          <span className="text-3xl font-bold text-text-primary">{price}</span>
          {price !== 'Free' && <span className="text-text-secondary">/month</span>}
        </div>
      </div>

      <div className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-accent-500 mt-0.5 flex-shrink-0" />
            <span className="text-sm text-text-primary">{feature}</span>
          </div>
        ))}
      </div>

      <Button
        className="w-full"
        variant={isPopular ? 'primary' : 'outline'}
        disabled={isCurrentPlan}
        onClick={onSelect}
      >
        {isCurrentPlan ? 'Current Plan' : `Choose ${name}`}
      </Button>
    </Card>
  )
}

const Pricing = () => {
  const { user, updateSubscription } = useAuth()

  const plans = [
    {
      name: 'Free',
      price: 'Free',
      description: 'Perfect for getting started',
      icon: Zap,
      features: [
        'Up to 3 active habits',
        'Basic reminders',
        'Simple progress tracking',
        'Web notifications',
        'Basic analytics'
      ]
    },
    {
      name: 'Pro',
      price: '$5',
      description: 'For serious habit builders',
      icon: Crown,
      isPopular: true,
      features: [
        'Unlimited habits',
        'AI-powered contextual reminders',
        'Advanced analytics & insights',
        'SMS notifications',
        'Custom reminder scheduling',
        'Habit templates',
        'Export data'
      ]
    },
    {
      name: 'Premium',
      price: '$10',
      description: 'For teams and families',
      icon: Users,
      features: [
        'Everything in Pro',
        'Family/team sharing',
        'Collaborative habits',
        'Advanced AI coaching',
        'Priority support',
        'Custom integrations',
        'Detailed reporting'
      ]
    }
  ]

  const handleSelectPlan = (planName) => {
    updateSubscription(planName.toLowerCase())
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-text-primary mb-4">
          Choose Your Plan
        </h1>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Start building better habits with our intelligent reminder system. 
          Upgrade anytime to unlock advanced AI features and insights.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {plans.map((plan) => (
          <PricingTier
            key={plan.name}
            name={plan.name}
            price={plan.price}
            description={plan.description}
            features={plan.features}
            icon={plan.icon}
            isPopular={plan.isPopular}
            isCurrentPlan={user?.subscription === plan.name.toLowerCase()}
            onSelect={() => handleSelectPlan(plan.name)}
          />
        ))}
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-text-primary text-center mb-8">
          Frequently Asked Questions
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <h3 className="font-semibold text-text-primary mb-2">
              How does the AI contextual reminder work?
            </h3>
            <p className="text-text-secondary text-sm">
              Our AI analyzes your activity patterns and timing to send reminders when they're most relevant and effective for building lasting habits.
            </p>
          </Card>
          
          <Card>
            <h3 className="font-semibold text-text-primary mb-2">
              Can I change plans anytime?
            </h3>
            <p className="text-text-secondary text-sm">
              Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately with prorated billing.
            </p>
          </Card>
          
          <Card>
            <h3 className="font-semibold text-text-primary mb-2">
              What happens to my data if I downgrade?
            </h3>
            <p className="text-text-secondary text-sm">
              Your data is always safe. If you downgrade, some features become limited but your habit history and progress remain intact.
            </p>
          </Card>
          
          <Card>
            <h3 className="font-semibold text-text-primary mb-2">
              Is there a family discount?
            </h3>
            <p className="text-text-secondary text-sm">
              The Premium plan includes family sharing for up to 6 members, making it more cost-effective than individual Pro plans.
            </p>
          </Card>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg p-8 text-white text-center">
        <h2 className="text-2xl font-bold mb-4">
          Ready to Transform Your Habits?
        </h2>
        <p className="mb-6 opacity-90">
          Join thousands of users who've built lasting habits with Wellness Tracker AI
        </p>
        <Button 
          variant="secondary" 
          className="bg-white text-primary-600 hover:bg-gray-100"
          onClick={() => handleSelectPlan('Pro')}
        >
          Start Your Free Trial
        </Button>
      </div>
    </div>
  )
}

export default Pricing