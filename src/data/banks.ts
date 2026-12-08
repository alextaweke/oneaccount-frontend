import type { Bank } from '../types';

// Fictional demo records. These balances are illustrative and are not bank data.
export const SAMPLE_BANKS: Bank[] = [
  { id: 'cbe', name: 'Commercial Bank of Ethiopia', shortName: 'CBE', accountType: 'Savings', maskedAccount: '•••• 1024', balance: 128450.75, color: '#16854a', accent: '#e1f3e8' },
  { id: 'abay', name: 'Abay Bank', shortName: 'AB', accountType: 'Current', maskedAccount: '•••• 5581', balance: 76230.50, color: '#1769aa', accent: '#e4f0fb' },
  { id: 'awash', name: 'Awash Bank', shortName: 'AW', accountType: 'Savings', maskedAccount: '•••• 0937', balance: 94200.00, color: '#e47b23', accent: '#fff0df' },
];
