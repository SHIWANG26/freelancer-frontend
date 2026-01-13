'use client'

import { Filter } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'

export function JobFilters() {
  return (
    <Card className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Filter className="w-5 h-5" />
          <span>Smart Filters</span>
        </h2>
        <button className="text-blue-500 text-sm hover:underline">
          Reset All
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Budget Range</label>
          <select className="w-full px-4 py-2 rounded-lg border bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600">
            <option>All Budgets</option>
            <option>$1000-$3000</option>
            <option>$3000-$5000</option>
            <option>$5000+</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Client Rating</label>
          <select className="w-full px-4 py-2 rounded-lg border bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600">
            <option>All Ratings</option>
            <option>4.5+ Stars</option>
            <option>4.0+ Stars</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Location</label>
          <select className="w-full px-4 py-2 rounded-lg border bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600">
            <option>All Countries</option>
            <option>United States</option>
            <option>United Kingdom</option>
            <option>Canada</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Skills</label>
          <Input type="text" placeholder="React, Java..." />
        </div>
      </div>
    </Card>
  )
}
