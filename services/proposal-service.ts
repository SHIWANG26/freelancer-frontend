import { Proposal, ProposalGeneratorInput } from '@/types/proposal'
import { apiClient } from '@/lib/api'

export async function generateProposal(input: ProposalGeneratorInput): Promise<string> {
  const response = await apiClient.post<{ proposal: string }>('/proposals/generate', input)
  return response.data.proposal
}

export async function saveProposal(proposal: Partial<Proposal>) {
  const response = await apiClient.post<Proposal>('/proposals', proposal)
  return response.data
}

export async function getProposals() {
  const response = await apiClient.get<Proposal[]>('/proposals')
  return response.data
}
