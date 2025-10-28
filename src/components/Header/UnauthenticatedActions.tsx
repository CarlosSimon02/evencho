import { Button } from '@mantine/core';
import Link from 'next/link';
import type { UnauthenticatedActionsProps } from './types';

export const UnauthenticatedActions = ({}: UnauthenticatedActionsProps) => (
  <>
    <Button component={Link} href="/discover" variant="default" size="sm">
      Explore Events
    </Button>
    <Button component={Link} href="/signin" size="sm">
      Sign In
    </Button>
  </>
);