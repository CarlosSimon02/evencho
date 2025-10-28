export type FormattedTime = {
  time: string;
  timezone: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
};

export type NavigationItem = {
  href: string;
  icon: React.ComponentType<{ size: string; className?: string }>;
  label: string;
};

export type NavigationLinksProps = {
  items: NavigationItem[];
};

export type UserMenuProps = {
  user: User;
};

export type CreateEventButtonProps = {
  visibleFrom?: string;
};

export type AuthenticatedActionsProps = {
  user: User;
};

export type UnauthenticatedActionsProps = Record<string, never>;