export type Screen = 'welcome' | 'otp' | 'consent' | 'home' | 'bank' | 'handoff' | 'send' | 'review' | 'done' | 'manage';
export interface Bank { id: string; name: string; shortName: string; accountType: string; maskedAccount: string; balance: number; color: string; accent: string; }
