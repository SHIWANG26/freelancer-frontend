'use client'

import { Card } from '@/components/ui/card'
import { BarChart3, TrendingUp, Target, FileText, Clock, Award, BookmarkPlus } from 'lucide-react'

export default function AnalyticsPage() {
  const stats = [
    { label: 'Total Leads', value: '1,247', change: '+12%', icon: Target },
    { label: 'Proposals Sent', value: '89', change: '+8%', icon: FileText },
    { label: 'Win Rate', value: '32%', change: '+5%', icon: TrendingUp },
    { label: 'Avg Response', value: '2.4h', change: '-15%', icon: Clock }
  ]

  const proposalPerformance = [
    { label: 'Accepted', value: 28, color: 'bg-green-500' },
    { label: 'Under Review', value: 35, color: 'bg-blue-500' },
    { label: 'Declined', value: 26, color: 'bg-red-500' },
    { label: 'Draft', value: 11, color: 'bg-gray-400' }
  ]

  const topSkills = [
    { skill: 'React', count: 45 },
    { skill: 'Node.js', count: 38 },
    { skill: 'Java', count: 32 },
    { skill: 'Spring Boot', count: 28 },
    { skill: 'Python', count: 25 },
    { skill: 'TypeScript', count: 22 }
  ]

  const recentActivity = [
    { action: 'Proposal sent', job: 'Full Stack Developer', time: '2 hours ago', icon: FileText, color: 'text-blue-500' },
    { action: 'Job saved', job: 'React Developer', time: '5 hours ago', icon: BookmarkPlus, color: 'text-green-500' },
    { action: 'Proposal accepted', job: 'Spring Boot Developer', time: '1 day ago', icon: Award, color: 'text-purple-500' },
    { action: 'New lead found', job: 'Java Developer', time: '2 days ago', icon: Target, color: 'text-orange-500' }
  ]

  const monthlyData = [
    { month: 'Jan', leads: 87, proposals: 12, wins: 4 },
    { month: 'Feb', leads: 102, proposals: 15, wins: 5 },
    { month: 'Mar', leads: 145, proposals: 18, wins: 6 },
    { month: 'Apr', leads: 198, proposals: 22, wins: 8 },
    { month: 'May', leads: 234, proposals: 28, wins: 9 },
    { month: 'Jun', leads: 281, proposals: 31, wins: 11 }
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <BarChart3 className="w-8 h-8 text-blue-500" />
          <span>Analytics & Insights</span>
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track your freelance performance and optimize your strategy
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <Card key={idx}>
            <div className="flex justify-between items-start mb-4">
              <stat.icon className="w-8 h-8 text-blue-500" />
              <span className={`text-sm font-semibold ${
                stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'
              }`}>
                {stat.change}
              </span>
            </div>
            <div className="text-3xl font-bold mb-1">{stat.value}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</div>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Proposal Performance */}
        <Card>
          <h2 className="text-lg font-semibold mb-4">Proposal Performance</h2>
          <div className="space-y-4">
            {proposalPerformance.map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-sm mb-2">
                  <span>{item.label}</span>
                  <span className="font-semibold">{item.value}%</span>
                </div>
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color}`}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Skills in Demand */}
        <Card>
          <h2 className="text-lg font-semibold mb-4">Top Skills in Demand</h2>
          <div className="space-y-3">
            {topSkills.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <span>{item.skill}</span>
                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-sm font-medium">
                  {item.count} jobs
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Monthly Performance Chart */}
      <Card className="mb-6">
        <h2 className="text-lg font-semibold mb-4">Monthly Performance</h2>
        <div className="h-64 flex items-end justify-between gap-2">
          {monthlyData.map((data, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex flex-col gap-1">
                <div
                  className="w-full bg-blue-500 rounded-t"
                  style={{ height: `${(data.leads / 300) * 200}px` }}
                  title={`${data.leads} leads`}
                />
                <div
                  className="w-full bg-green-500 rounded-t"
                  style={{ height: `${(data.proposals / 35) * 100}px` }}
                  title={`${data.proposals} proposals`}
                />
                <div
                  className="w-full bg
