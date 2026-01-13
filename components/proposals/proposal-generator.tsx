'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useGenerateProposal } from '@/hooks/use-proposals'

export function ProposalGenerator() {
  const [proposal, setProposal] = useState('')
  const { mutate: generateProposal, isPending } = useGenerateProposal()
  const [formData, setFormData] = useState({
    jobId: '',
    skills: '',
    experienceLevel: 'expert',
    tone: 'professional'
  })

  const handleGenerate = () => {
    generateProposal({
      jobId: formData.jobId,
      jobTitle: 'Full Stack Developer for E-commerce Platform',
      jobDescription: 'Sample description',
      skills: formData.skills.split(',').map(s => s.trim()),
      experienceLevel: formData.experienceLevel,
      tone: formData.tone as any,
    }, {
      onSuccess: (data) => {
        setProposal(data)
      }
    })
  }

  return (
    <div className="grid md:grid-cols-2 gap-6 mb-6">
      <Card>
        <h2 className="text-lg font-semibold mb-4">Job Details</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Select Job</label>
            <select 
              className="w-full px-4 py-2 rounded-lg border bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600"
              value={formData.jobId}
              onChange={(e) => setFormData({...formData, jobId: e.target.value})}
            >
              <option>Full Stack Developer for E-commerce Platform</option>
              <option>Spring Boot Microservices Developer</option>
              <option>React Developer for SaaS Dashboard</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Your Skills</label>
            <Input 
              type="text" 
              placeholder="React, Node.js, MongoDB..."
              value={formData.skills}
              onChange={(e) => setFormData({...formData, skills: e.target.value})}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Experience Level</label>
            <select 
              className="w-full px-4 py-2 rounded-lg border bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600"
              value={formData.experienceLevel}
              onChange={(e) => setFormData({...formData, experienceLevel: e.target.value})}
            >
              <option value="expert">Expert (5+ years)</option>
              <option value="intermediate">Intermediate (2-5 years)</option>
              <option value="beginner">Beginner (0-2 years)</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Tone</label>
            <select 
              className="w-full px-4 py-2 rounded-lg border bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600"
              value={formData.tone}
              onChange={(e) => setFormData({...formData, tone: e.target.value})}
            >
              <option value="professional">Professional</option>
              <option value="friendly">Friendly</option>
              <option value="formal">Formal</option>
            </select>
          </div>
          
          <Button 
            onClick={handleGenerate} 
            disabled={isPending}
            className="w-full"
          >
            {isPending ? 'Generating...' : 'Generate Proposal'}
          </Button>
        </div>
      </Card>

      <Card>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Generated Proposal</h2>
          {proposal && (
            <button className="text-blue-500 hover:underline text-sm">Copy</button>
          )}
        </div>
        <textarea 
          value={proposal}
          onChange={(e) => setProposal(e.target.value)}
          placeholder="Your AI-generated proposal will appear here..."
          className="w-full h-96 px-4 py-3 rounded-lg border resize-none bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600"
        />
      </Card>
    </div>
  )
}
