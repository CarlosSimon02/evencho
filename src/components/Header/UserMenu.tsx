import { ActionIcon, Avatar, Menu, Text, rem } from '@mantine/core';
import { IconLogout, IconSettings, IconUser } from '@tabler/icons-react';
import Link from 'next/link';
import type { UserMenuProps } from './types';

export const UserMenu = ({ user }: UserMenuProps) => (
  <Menu shadow="md" width={rem(240)} position="bottom-end">
    <Menu.Target>
      <ActionIcon variant="default" size="lg" radius="xl">
        <Avatar src={user.avatar} size="sm" radius="xl" />
      </ActionIcon>
    </Menu.Target>

    <Menu.Dropdown>
      <Menu.Item
        component={Link}
        href={`/user/${user.id}`}
        leftSection={<Avatar src={user.avatar} size="sm" radius="xl" />}
      >
        <div>
          <Text size="sm" fw={500}>
            {user.name}
          </Text>
          <Text size="xs" c="dimmed">
            {user.email}
          </Text>
        </div>
      </Menu.Item>

      <Menu.Divider />

      <Menu.Item
        component={Link}
        href={`/user/${user.id}`}
        leftSection={<IconUser size={rem(16)} />}
      >
        View Profile
      </Menu.Item>

      <Menu.Item
        component={Link}
        href="/settings"
        leftSection={<IconSettings size={rem(16)} />}
      >
        Settings
      </Menu.Item>

      <Menu.Divider />

      <Menu.Item color="red" leftSection={<IconLogout size={rem(16)} />}>
        Sign Out
      </Menu.Item>
    </Menu.Dropdown>
  </Menu>
);