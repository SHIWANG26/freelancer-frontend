'use client'

import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

export function CTASection() {
  const router = useRouter()

  return (
    <section className="py-20 bg-gradient-to-r from-blue-500 to-purple-500 dark:from-blue-900 dark:to-purple-900">
      <div className="max-w-4xl mx-auto text-center px-4">
        <h2 className="text-4xl font-bold text-white mb-6">
          Ready to Land Your Next Project?
        </h2>
        <p className="text-xl text-blue-100 mb-8">
          Join thousands of freelancers who are winning more work with LeadScout.
        </p>
        <Button
          size="lg"
          onClick={() => router.push('/dashboard')}
          className="bg-white text-blue-600 hover:bg-gray-100"
        >
          Start Free Trial
        </Button>
      </div>
    </section>
  )
}
