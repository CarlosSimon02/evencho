import { IconCalendar, IconCompass, IconTicket } from '@tabler/icons-react';
import type { FormattedTime, NavigationItem, User } from './types';

export const getFormattedTime = (): FormattedTime => {
  const now = new Date();
  const timeString = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  const offset = -now.getTimezoneOffset() / 60;
  const timezoneString = `GMT${offset >= 0 ? '+' : ''}${offset}`;
  return { time: timeString, timezone: timezoneString };
};

export const mockUser: User = {
  id: 'user123',
  name: 'John Doe',
  email: 'john.doe@example.com',
  avatar: 'https://github.com/shadcn.png',
};

export const authenticatedNavItems: NavigationItem[] = [
  { href: '/home', icon: IconTicket, label: 'Events' },
  { href: '/calendars', icon: IconCalendar, label: 'Calendar' },
  { href: '/discover', icon: IconCompass, label: 'Discover' },
];