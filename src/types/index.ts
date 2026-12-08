export type Screen = 'welcome' | 'otp' | 'consent' | 'home' | 'bank' | 'handoff' | 'send' | 'review' | 'done' | 'manage';
export interface Bank { id: string; name: string; accountType: string; maskedAccount: string; color: string; }
