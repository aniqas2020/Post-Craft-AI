
import React from 'react';
import { SocialPlatform } from './types';

export const PLATFORM_ICONS: Record<SocialPlatform, React.ReactNode> = {
  [SocialPlatform.INSTAGRAM]: <i className="fab fa-instagram text-pink-600"></i>,
  [SocialPlatform.TWITTER]: <i className="fab fa-x-twitter text-slate-900"></i>,
  [SocialPlatform.LINKEDIN]: <i className="fab fa-linkedin text-blue-700"></i>,
  [SocialPlatform.FACEBOOK]: <i className="fab fa-facebook text-blue-600"></i>,
};

export const PLATFORM_COLORS: Record<SocialPlatform, string> = {
  [SocialPlatform.INSTAGRAM]: 'border-pink-500',
  [SocialPlatform.TWITTER]: 'border-slate-800',
  [SocialPlatform.LINKEDIN]: 'border-blue-700',
  [SocialPlatform.FACEBOOK]: 'border-blue-500',
};
