export interface Job {
  id: string;
  title: string;
  description: string;
  budget: string;
  budgetMin?: number;
  budgetMax?: number;
  skills: string[];
  clientRating: number;
  postedTime: string;
  proposals: number;
  clientScore: number;
  verified: boolean;
  location: string;
  platform: 'upwork' | 'freelancer' | 'fiverr' | 'linkedin';
  status: 'active' | 'closed' | 'filled';
  clientHistory?: {
    totalSpent: number;
    hireRate: number;
    reviewsCount: number;
  };
}

export interface JobFilter {
  skills: string[];
  budget: 'all' | '1000-3000' | '3000-5000' | '5000+';
  clientRating: 'all' | '4.0+' | '4.5+' | '4.8+';
  location: string;
  platforms?: string[];
}
