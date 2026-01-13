import { Sidebar } from '@/components/layout/sidebar'
import { DashboardNavbar } from '@/components/layout/dashboard-navbar'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <DashboardNavbar />
      <div className="flex pt-16">
        <Sidebar />
        <main className="ml-64 flex-1 p-8">{children}</main>
      </div>
    </div>
  )
}
