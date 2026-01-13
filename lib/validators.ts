import { z } from 'zod'

export const jobFilterSchema = z.object({
  skills: z.array(z.string()),
  budget: z.enum(['all', '1000-3000', '3000-5000', '5000+']),
  clientRating: z.enum(['all', '4.0+', '4.5+', '4.8+']),
  location: z.string(),
})

export const proposalSchema = z.object({
  jobId: z.string(),
  content: z.string().min(100),
  tone: z.enum(['professional', 'friendly', 'formal']),
})
