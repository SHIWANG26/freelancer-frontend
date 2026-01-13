'use client'

import { useProposals } from '@/hooks/use-proposals'
import { Card } from '@/components/ui/card'

export function ProposalList() {
  const { data: proposals } = useProposals()

  const previousProposals = [
    { job: 'Full Stack Developer', date: '2 hours ago', status: 'Sent' },
    { job: 'Spring Boot Developer', date: '1 day ago', status: 'Viewed' },
    { job: 'React Developer', date: '2 days ago', status: 'Accepted' }
  ]

  return (
    <Card>
      <h2 className="text-lg font-semibold mb-4">Previous Proposals</h2>
      <div className="space-y-3">
        {previousProposals.map((item, idx) => (
          <div 
            key={idx} 
            className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700 flex justify-between items-center"
          >
            <div>
              <div className="font-medium">{item.job}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{item.date}</div>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm ${
              item.status === 'Accepted' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
              item.status === 'Viewed' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' :
              'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
            }`}>
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </Card>
  )
}
