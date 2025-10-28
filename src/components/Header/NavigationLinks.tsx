import { Group, Text, rem } from '@mantine/core';
import Link from 'next/link';
import classes from './Header.module.css';
import type { NavigationLinksProps } from './types';

export const NavigationLinks = ({ items }: NavigationLinksProps) => (
  <Group gap="0" className={classes.navLinks} wrap="nowrap">
    {items.map(({ href, icon: Icon, label }) => (
      <Link key={href} href={href} className={classes.navLink}>
        <Icon size={rem(18)} className={classes.navIcon} />
        <Text className={classes.navLabel}>{label}</Text>
      </Link>
    ))}
  </Group>
);