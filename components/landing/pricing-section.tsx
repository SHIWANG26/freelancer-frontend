import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: '₹499',
    features: [
      '10 alerts/day',
      'Basic filtering',
      'Email notifications',
      '5 AI proposals/month'
    ]
  },
  {
    name: 'Pro',
    price: '₹999',
    popular: true,
    features: [
      'Unlimited alerts',
      'Advanced filtering',
      'All notification channels',
      'Unlimited AI proposals',
      'Client scoring',
      'Priority support'
    ]
  },
  {
    name: 'Agency',
    price: '₹1999',
    features: [
      'Everything in Pro',
      'Team dashboard',
      '5 user accounts',
      'Custom integrations',
      'Dedicated manager',
      'API access'
    ]
  }
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16">Simple, Transparent Pricing</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`p-8 rounded-xl ${
                plan.popular ? 'border-2 border-blue-500 scale-105' : 'border'
              } bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 relative`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-blue-500 text-white rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-gray-600 dark:text-gray-400">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.popular ? 'default' : 'outline'}
                className="w-full"
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
