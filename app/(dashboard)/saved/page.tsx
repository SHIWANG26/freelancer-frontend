'use client'

import { useState } from 'react'
import { JobCard } from '@/components/jobs/job-card'
import { BookmarkPlus } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function SavedJobsPage() {
  const router = useRouter()
  const [savedJobs, setSavedJobs] = useState([
    {
      id: '1',
      title: 'Full Stack Developer for E-commerce Platform',
      description: 'Looking for an experienced developer to build a modern e-commerce platform using React and Node.js...',
      budget: '$3000-$5000',
      skills: ['React', 'Node.js', 'MongoDB'],
      clientRating: 4.8,
      postedTime: '2 hours ago',
      proposals: 8,
      clientScore: 95,
      verified: true,
      location: 'United States',
      platform: 'upwork' as const,
      status: 'active' as const
    },
    {
      id: '2',
      title: 'Spring Boot Microservices Developer',
      description: 'Need a Java expert to develop microservices architecture for our enterprise application...',
      budget: '$4000-$6000',
      skills: ['Java', 'Spring Boot', 'Docker'],
      clientRating: 4.9,
      postedTime: '4 hours ago',
      proposals: 5,
      clientScore: 98,
      verified: true,
      location: 'United Kingdom',
      platform: 'upwork' as const,
      status: 'active' as const
    }
  ])

  const handleRemove = (jobId: string) => {
    setSavedJobs(savedJobs.filter(job => job.id !== jobId))
  }

  const handleGenerateProposal = (job: any) => {
    router.push(`/proposals?jobId=${job.id}`)
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <BookmarkPlus className="w-8 h-8 text-blue-500" />
          <span>Saved Jobs</span>
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Jobs you've bookmarked for later ({savedJobs.length} saved)
        </p>
      </div>

      {savedJobs.length === 0 ? (
        <div className="text-center py-16">
          <BookmarkPlus className="w-16
