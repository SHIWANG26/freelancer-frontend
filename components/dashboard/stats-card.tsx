import { Target, FileText, TrendingUp, Clock, LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui/card'

interface Stat {
  label: string
  value: string
  change: string
  icon: LucideIcon
}

const stats: Stat[] = [
  { label: 'Total Leads', value: '1,247', change: '+12%', icon: Target },
  { label: 'Proposals Sent', value: '89', change: '+8%', icon: FileText },
  { label: 'Win Rate', value: '32%', change: '+5%', icon: TrendingUp },
  { label: 'Avg Response', value: '2.4h', change: '-15%', icon: Clock }
]

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, idx) => (
        <Card key={idx}>
          <div className="flex justify-between items-start mb-4">
            <stat.icon className="w-8 h-8 text-blue-500" />
            <span className={`text-sm font-semibold ${
              stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'
            }`}>
              {stat.change}
            </span>
          </div>
          <div className="text-3xl font-bold mb-1">{stat.value}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</div>
        </Card>
      ))}
    </div>
  )
}
