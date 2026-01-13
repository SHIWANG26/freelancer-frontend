export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
  skills: string[];
  experienceLevel: 'beginner' | 'intermediate' | 'expert';
  bio?: string;
  portfolio?: string;
  subscription: 'free' | 'starter' | 'pro' | 'agency';
  preferences: UserPreferences;
}

export interface UserPreferences {
  emailNotifications: boolean;
  whatsappAlerts: boolean;
  telegramNotifications: boolean;
  alertFrequency: 'instant' | 'daily' | 'weekly';
}
