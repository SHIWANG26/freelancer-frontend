import { useQuery } from '@tanstack/react-query'
import { getJobs } from '@/services/job-service'
import { JobFilter } from '@/types/job'

export function useJobs(filters?: Partial<JobFilter>) {
  return useQuery({
    queryKey: ['jobs', filters],
    queryFn: () => getJobs(filters),
  })
}
