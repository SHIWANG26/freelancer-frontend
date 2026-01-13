import { NextRequest, NextResponse } from 'next/server'
import { generateProposal } from '@/services/proposal-service'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const proposal = await generateProposal(body)
    
    return NextResponse.json({
      success: true,
      data: proposal,
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to generate proposal' },
      { status: 500 }
    )
  }
}
