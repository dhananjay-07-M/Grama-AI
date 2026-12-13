import type { User } from '@netlify/identity';
import { UserProfile } from '../types';

const DEFAULT_PREFERENCES = { hourlySms: true, schemeCalls: true, jobAlerts: true, emailReports: true };

// Build the app profile from a verified Identity user, keeping any locally saved farm details for the same account
export const profileFromUser = (user: User): UserProfile => {
  let saved: any = null;
  try {
    const raw = localStorage.getItem('gramai_profile');
    if (raw) saved = JSON.parse(raw);
  } catch { /* ignore */ }
  const sameUser = saved && saved.email && user.email && saved.email.toLowerCase() === user.email.toLowerCase();
  return {
    isRegistered: true,
    isAuthenticated: true,
    name: (sameUser && saved.name) || user.name || (user.email ? user.email.split('@')[0] : 'Farmer'),
    phone: '',
    email: user.email || '',
    currentCrop: sameUser ? saved.currentCrop : undefined,
    location: sameUser ? saved.location : undefined,
    preferences: sameUser && saved.preferences ? saved.preferences : DEFAULT_PREFERENCES,
  };
};
