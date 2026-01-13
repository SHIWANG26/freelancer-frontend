import { NextRequest, NextResponse } from 'next/server'
import { getJobs } from '@/services/job-service'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const page = parseInt(searchParams.get('page') || '1')
    const skills = searchParams.get('skills')?.split(',') || []
    
    const jobs = await getJobs({ page, skills })
    
    return NextResponse.json({
      success: true,
      data: jobs,
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch jobs' },
      { status: 500 }
    )
  }
}
