import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { generateProposal, getProposals } from '@/services/proposal-service'

export function useProposals() {
  return useQuery({
    queryKey: ['proposals'],
    queryFn: getProposals,
  })
}

export function useGenerateProposal() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: generateProposal,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['proposals'] })
    },
  })
}
