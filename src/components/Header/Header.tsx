"use client";

import {
  Box,
  Container,
  Group,
  Text,
  rem,
} from '@mantine/core';
import { IconSparkles } from '@tabler/icons-react';
import Link from 'next/link';
import { useMemo } from 'react';
import { AuthenticatedActions } from './AuthenticatedActions';
import classes from './Header.module.css';
import { NavigationLinks } from './NavigationLinks';
import type { FormattedTime } from './types';
import { UnauthenticatedActions } from './UnauthenticatedActions';
import { authenticatedNavItems, getFormattedTime, mockUser } from './utils';

export const Header = () => {
  const isAuthenticated = true;
  const { time, timezone }: FormattedTime = useMemo(getFormattedTime, []);

  return (
    <Box>
      <header className={classes.header}>
        <div className={classes.headerContent}>
          <Link href="/" className={classes.logoWrapper}>
            <IconSparkles size={rem(28)} stroke={1.5} />
            {!isAuthenticated && (
              <Text size="lg" fw={700}>
                Evencho
              </Text>
            )}
          </Link>

          {isAuthenticated && (
            <Container size="37rem" className={classes.navContainer}>
              <NavigationLinks items={authenticatedNavItems} />
            </Container>
          )}

          <Group
            gap="sm"
            wrap="nowrap"
            justify="flex-end"
            className={classes.rightSection}
          >
            <Text size="sm" className={classes.timeDisplay}>
              {time} {timezone}
            </Text>

            {isAuthenticated ? (
              <AuthenticatedActions user={mockUser} />
            ) : (
              <UnauthenticatedActions />
            )}
          </Group>
        </div>
      </header>
    </Box>
  );
};