'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Target, Sparkles, BookmarkPlus, BarChart3, Settings, LogOut } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { icon: Target, label: 'Job Leads', href: '/dashboard' },
  { icon: Sparkles, label: 'AI Proposals', href: '/proposals' },
  { icon: BookmarkPlus, label: 'Saved Jobs', href: '/saved' },
  { icon: BarChart3, label: 'Analytics', href: '/analytics' },
  { icon: Settings, label: 'Settings', href: '/settings' },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 fixed h-full bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 pt-6">
      <nav className="space-y-1 px-3">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition font-medium',
              pathname === item.href
                ? 'bg-blue-500 text-white'
                : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
            )}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      
      <div className="absolute bottom-8 left-3 right-3">
        <Link
          href="/"
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Back to Home</span>
        </Link>
      </div>
    </aside>
  )
}
