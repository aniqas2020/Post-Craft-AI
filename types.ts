
export enum SocialPlatform {
  INSTAGRAM = 'Instagram',
  TWITTER = 'Twitter/X',
  LINKEDIN = 'LinkedIn',
  FACEBOOK = 'Facebook'
}

export enum PostTone {
  PROFESSIONAL = 'Professional',
  CASUAL = 'Casual',
  FUNNY = 'Funny',
  MOTIVATIONAL = 'Motivational',
  INFORMATIVE = 'Informative',
  STORYTELLING = 'Storytelling'
}

export enum PostGoal {
  ENGAGEMENT = 'Engagement',
  PROMOTION = 'Promotion',
  AWARENESS = 'Awareness',
  SALES = 'Sales'
}

export interface GeneratedPost {
  id: string;
  platform: SocialPlatform;
  content: string;
  hashtags: string[];
  tone: PostTone;
  createdAt: Date;
}

export interface BrandVoice {
  name: string;
  description: string;
  targetAudience: string;
  keywords: string[];
}

export interface AppState {
  history: GeneratedPost[];
  brandVoice: BrandVoice | null;
  activeView: 'generator' | 'image-caption' | 'calendar' | 'brand-voice' | 'history';
}
