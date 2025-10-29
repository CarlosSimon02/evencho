"use client";

import { Card, Group, Skeleton, Stack, Text } from "@mantine/core";

type LocalEventCardProps = {
  countryCode: string;
  countryName: string;
  eventCount: string;
  onClick?: (countryName: string) => void;
};

const getCountryFlagEmoji = (countryCode: string): string => {
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
};

const LocalEventCardRoot = ({ 
  countryCode, 
  countryName, 
  eventCount, 
  onClick 
}: LocalEventCardProps) => {
  return (
    <Card
      padding="md"
      radius="md"
      withBorder
      style={{ cursor: "pointer" }}
      component="button"
      onClick={() => onClick?.(countryName)}
    >
      <Group gap="md" wrap="nowrap" align="center">
        <Text 
          size="2rem" 
          style={{ lineHeight: 1 }} 
          role="img" 
          aria-label={`${countryName} flag`}
        >
          {getCountryFlagEmoji(countryCode)}
        </Text>
        <Stack ta="left" gap={4} style={{ flex: 1, minWidth: 0 }}>
          <Text size="md" fw={600} lineClamp={1}>
            {countryName}
          </Text>
          <Text size="sm" c="dimmed" lineClamp={1}>
            {eventCount}
          </Text>
        </Stack>
      </Group>
    </Card>
  );
};

const LocalEventCardSkeleton = () => {
  return (
    <Card padding="md" radius="md" withBorder>
      <Group gap="md" wrap="nowrap" align="center">
        <Skeleton height={40} width={40} radius="md" />
        <Stack gap={4} style={{ flex: 1 }}>
          <Skeleton height={14} width="80%" />
          <Skeleton height={12} width="60%" />
        </Stack>
      </Group>
    </Card>
  );
};

type LocalEventCardType = typeof LocalEventCardRoot & {
  Skeleton: typeof LocalEventCardSkeleton;
};

const LocalEventCard = LocalEventCardRoot as LocalEventCardType;
LocalEventCard.Skeleton = LocalEventCardSkeleton;

export { LocalEventCard };
