'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Settings, Bell, User, Lock, CreditCard } from 'lucide-react'

export default function SettingsPage() {
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    skills: 'React, Node.js, Java, Spring Boot',
    experienceLevel: 'expert',
    bio: 'Full-stack developer with 5+ years of experience',
    hourlyRate: '50'
  })

  const [notifications, setNotifications] = useState({
    email: true,
    whatsapp: true,
    telegram: false,
    frequency: 'instant'
  })

  const [filters, setFilters] = useState({
    minBudget: '1000',
    preferredSkills: 'React, Node.js, Java',
    excludeKeywords: 'test, QA',
    minClientRating: '4.0'
  })

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <Settings className="w-8 h-8 text-blue-500" />
          <span>Settings & Profile</span>
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your account and preferences
        </p>
      </div>

      <div className="space-y-6">
        {/* Profile Information */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <User className="w-5 h-5 text-blue-500" />
            <h2 className="text-lg font-semibold">Profile Information</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <Input
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <Input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Primary Skills</label>
              <Input
                value={profile.skills}
                onChange={(e) => setProfile({ ...profile, skills: e.target.value })}
                placeholder="React, Node.js, Java..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Experience Level</label>
              <select
                className="w-full px-4 py-2 rounded-lg border bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                value={profile.experienceLevel}
                onChange={(e) => setProfile({ ...profile, experienceLevel: e.target.value })}
              >
                <option value="expert">Expert (5+ years)</option>
                <option value="intermediate">Intermediate (2-5 years)</option>
                <option value="beginner">Beginner (0-2 years)</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Bio</label>
              <textarea
                className="w-full px-4 py-2 rounded-lg border bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 resize-none"
                rows={3}
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Hourly Rate ($)</label>
              <Input
                type="number"
                value={profile.hourlyRate}
                onChange={(e) => setProfile({ ...profile, hourlyRate: e.target.value })}
              />
            </div>
          </div>
          <div className="mt-6">
            <Button>Save Profile</Button>
          </div>
        </Card>

        {/* Alert Preferences */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-blue-500" />
            <h2 className="text-lg font-semibold">Alert Preferences</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Email Notifications</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Receive job alerts via email
                </div>
              </div>
              <label className="relative inline-block w-12 h-6">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={notifications.email}
                  onChange={(e) => setNotifications({ ...notifications, email: e.target.checked })}
                />
                <div className="w-12 h-6 bg-gray-300 dark:bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500" />
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">WhatsApp Alerts</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Get instant notifications on WhatsApp
                </div>
              </div>
              <label className="relative inline-block w-12 h-6">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={notifications.whatsapp}
                  onChange={(e) => setNotifications({ ...notifications, whatsapp: e.target.checked })}
                />
                <div className="w-12 h-6 bg-gray-300 dark:bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500" />
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Telegram Notifications</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Receive alerts on Telegram
                </div>
              </div>
              <label className="relative inline-block w-12 h-6">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={notifications.telegram}
                  onChange={(e) => setNotifications({ ...notifications, telegram: e.target.checked })}
                />
                <div className="w-12 h-6 bg-gray-300 dark:bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500" />
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Alert Frequency</label>
              <select
                className="w-full px-4 py-2 rounded-lg border bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                value={notifications.frequency}
                onChange={(e) => setNotifications({ ...notifications, frequency: e.target.value })}
              >
                <option value="instant">Instant</option>
                <option value="daily">Daily Digest</option>
                <option value="weekly">Weekly Summary</option>
              </select>
            </div>
          </div>
          <div className="mt-6">
            <Button>Save Preferences</Button>
          </div>
        </Card>

        {/* Job Filters */}
        <Card>
          <h2 className="text-lg font-semibold mb-4">Default Job Filters</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Minimum Budget ($)</label>
              <Input
                type="number"
                value={filters.minBudget}
                onChange={(e) => setFilters({ ...filters, minBudget: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Minimum Client Rating</label>
              <select
                className="w-full px-4 py-2 rounded-lg border bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                value={filters.minClientRating}
                onChange={(e) => setFilters({ ...filters, minClientRating: e.target.value })}
              >
                <option value="3.0">3.0+ Stars</option>
                <option value="4.0">4.0+ Stars</option>
                <option value="4.5">4.5+ Stars</option>
                <option value="4.8">4.8+ Stars</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Preferred Skills</label>
              <Input
                value={filters.preferredSkills}
                onChange={(e) => setFilters({ ...filters, preferredSkills: e.target.value })}
                placeholder="React, Node.js..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Exclude Keywords</label>
              <Input
                value={filters.excludeKeywords}
                onChange={(e) => setFilters({ ...filters, excludeKeywords: e.target.value })}
                placeholder="test, junior..."
              />
            </div>
          </div>
          <div className="mt-6">
            <Button>Save Filters</Button>
          </div>
        </Card>

        {/* Subscription */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <CreditCard className="w-5 h-5 text-blue-500" />
            <h2 className="text-lg font-semibold">Subscription</h2>
          </div>
          <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div>
              <div className="font-semibold text-lg">Pro Plan</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                ₹999/month • Renews on Jan 24, 2026
              </div>
            </div>
            <Button variant="outline">Manage Plan</Button>
          </div>
        </Card>

        {/* Security */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Lock className="w-5 h-5 text-blue-500" />
            <h2 className="text-lg font-semibold">Security</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Current Password</label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">New Password</label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Confirm New Password</label>
              <Input type="password" placeholder="••••••••" />
            </div>
          </div>
          <div className="mt-6">
            <Button>Update Password</Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
