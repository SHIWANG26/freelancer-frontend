'use client'

import { useJobs } from '@/hooks/use-jobs'
import { JobCard } from './job-card'
import { useRouter } from 'next/navigation'

export function JobList() {
  const { data: jobs, isLoading } = useJobs()
  const router = useRouter()

  const handleGenerateProposal = (job: any) => {
    router.push(`/proposals?jobId=${job.id}`)
  }

  const handleSave = async (jobId: string) => {
    // Implement save functionality
    console.log('Saving job:', jobId)
  }

  if (isLoading) {
    return <div>Loading jobs...</div>
  }

  return (
    <div className="space-y-4">
      {jobs?.map((job) => (
        <JobCard 
          key={job.id} 
          job={job}
          onGenerateProposal={handleGenerateProposal}
          onSave={handleSave}
        />
      ))}
    </div>
  )
}
