'use client'

import { Job } from '@/types/job'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Star, DollarSign, Clock, Globe, FileText, Save } from 'lucide-react'

interface JobCardProps {
  job: Job
  onGenerateProposal: (job: Job) => void
  onSave: (jobId: string) => void
}

export function JobCard({ job, onGenerateProposal, onSave }: JobCardProps) {
  return (
    <Card className="hover:shadow-md transition">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-semibold">{job.title}</h3>
            {job.verified && (
              <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded text-xs font-medium">
                Verified Client
              </span>
            )}
            <span className={`px-2 py-1 rounded text-xs font-medium ${
              job.clientScore >= 90 
                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' 
                : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
            }`}>
              Score: {job.clientScore}
            </span>
          </div>
          
          <p className="text-gray-600 dark:text-gray-400 mb-3">{job.description}</p>
          
          <div className="flex flex-wrap gap-2 mb-3">
            {job.skills.map((skill) => (
              <span key={skill} className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-sm">
                {skill}
              </span>
            ))}
          </div>
          
          <div className="flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <DollarSign className="w-4 h-4" />
              <span className="font-semibold">{job.budget}</span>
            </span>
            <span className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500" />
              <span>{job.clientRating}</span>
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{job.postedTime}</span>
            </span>
            <span className="flex items-center gap-1">
              <FileText className="w-4 h-4" />
              <span>{job.proposals} proposals</span>
            </span>
            <span className="flex items-center gap-1">
              <Globe className="w-4 h-4" />
              <span>{job.location}</span>
            </span>
          </div>
        </div>
        
        <div className="flex flex-col gap-2 ml-4">
          <Button onClick={() => onGenerateProposal(job)}>
            Generate Proposal
          </Button>
          <Button variant="outline" onClick={() => onSave(job.id)}>
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
        </div>
      </div>
    </Card>
  )
}
