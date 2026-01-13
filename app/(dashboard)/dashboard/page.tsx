import { StatsCards } from '@/components/dashboard/stats-cards'
import { JobFilters } from '@/components/jobs/job-filter'
import { JobList } from '@/components/jobs/job-list'

export default function DashboardPage() {
  return (
    <div>
      <StatsCards />
      <JobFilters />
      <JobList />
    </div>
  )
}
