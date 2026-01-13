import { Card } from '@/components/ui/card'
import { Target, Bell, Sparkles, Star, TrendingUp, Globe } from 'lucide-react'

const features = [
  {
    icon: Target,
    title: 'Smart Lead Filtering',
    description: 'AI filters jobs by skills, budget, and client quality. Only see relevant opportunities.'
  },
  {
    icon: Bell,
    title: 'Instant Alerts',
    description: 'Get notified via email, WhatsApp, or Telegram the moment a matching project is posted.'
  },
  {
    icon: Sparkles,
    title: 'AI Proposal Generator',
    description: 'Generate personalized, winning proposals in seconds with our AI-powered assistant.'
  },
  {
    icon: Star,
    title: 'Client Scoring',
    description: 'See client ratings, payment history, and hire probability before you apply.'
  },
  {
    icon: TrendingUp,
    title: 'Analytics Dashboard',
    description: 'Track your win rate, response times, and optimize your freelance strategy.'
  },
  {
    icon: Globe,
    title: 'Multi-Platform',
    description: 'Aggregate leads from Upwork, Freelancer, Fiverr, LinkedIn, and more in one place.'
  }
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16">
          Everything You Need to Win More Projects
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <Card key={idx} className="hover:shadow-xl transition">
              <feature.icon className="w-12 h-12 text-blue-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
