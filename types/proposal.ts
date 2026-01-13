export interface Proposal {
  id: string;
  jobId: string;
  jobTitle: string;
  content: string;
  status: 'draft' | 'sent' | 'viewed' | 'accepted' | 'declined';
  createdAt: Date;
  sentAt?: Date;
  tone: 'professional' | 'friendly' | 'formal';
}

export interface ProposalGeneratorInput {
  jobId: string;
  jobTitle: string;
  jobDescription: string;
  skills: string[];
  experienceLevel: string;
  tone: 'professional' | 'friendly' | 'formal';
  userBio?: string;
}
