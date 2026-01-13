import { ProposalGenerator } from '@/components/proposals/proposal-generator'
import { ProposalList } from '@/components/proposals/proposal-list'

export default function ProposalsPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          AI Proposal Generator
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Generate personalized, winning proposals in seconds
        </p>
      </div>
      <ProposalGenerator />
      <ProposalList />
    </div>
  )
}
