import { ActionIcon, Button, rem } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';
import Link from 'next/link';
import type { CreateEventButtonProps } from './types';

export const CreateEventButton = ({ visibleFrom }: CreateEventButtonProps) => (
  <>
    <ActionIcon
      component={Link}
      href="/events/create"
      variant="default"
      size="lg"
      display={{ base: 'block', sm: 'none' }}
    >
      <IconPlus size={rem(16)} />
    </ActionIcon>
    <Button
      component={Link}
      variant="default"
      href="/events/create"
      size="sm"
      leftSection={<IconPlus size={rem(16)} />}
      visibleFrom={visibleFrom}
    >
      Create Event
    </Button>
  </>
);