import { Job, JobFilter } from '@/types/job'
import { apiClient } from '@/lib/api'

export async function getJobs(filters?: Partial<JobFilter> & { page?: number }) {
  const response = await apiClient.get<Job[]>('/jobs', {
    params: filters,
  })
  return response.data
}

export async function getJobById(id: string) {
  const response = await apiClient.get<Job>(`/jobs/${id}`)
  return response.data
}

export async function saveJob(jobId: string) {
  const response = await apiClient.post(`/jobs/${jobId}/save`)
  return response.data
}
