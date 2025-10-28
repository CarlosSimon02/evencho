import { ActionIcon, rem, Tooltip } from '@mantine/core';
import { IconBell, IconSearch } from '@tabler/icons-react';
import { CreateEventButton } from './CreateEventButton';
import type { AuthenticatedActionsProps } from './types';
import { UserMenu } from './UserMenu';

export const AuthenticatedActions = ({ user }: AuthenticatedActionsProps) => (
  <>
    <CreateEventButton visibleFrom="sm" />

    <Tooltip label="Search" position="bottom">
      <ActionIcon variant="default" size="lg">
        <IconSearch size={rem(18)} />
      </ActionIcon>
    </Tooltip>

    <Tooltip label="Notifications" position="bottom">
      <ActionIcon variant="default" size="lg">
        <IconBell size={rem(18)} />
      </ActionIcon>
    </Tooltip>

    <UserMenu user={user} />
  </>
);