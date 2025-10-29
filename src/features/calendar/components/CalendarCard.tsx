"use client";

import { Avatar, Button, Card, Group, Skeleton, Stack, Text } from "@mantine/core";
import type { Calendar } from "../types";

type CalendarCardProps = {
  calendar: Calendar;
  onClick?: (calendar: Calendar) => void;
  onSubscribe?: (calendar: Calendar) => void;
};

const CalendarCardRoot = ({ calendar, onClick, onSubscribe }: CalendarCardProps) => {
  return (
    <Card
      padding="lg" 
      radius="md" 
      withBorder
      style={{ cursor: onClick ? "pointer" : undefined }}
      onClick={() => onClick?.(calendar)}
    >
      <Stack gap="md">
        <Group justify="space-between" align="flex-start">
          <Avatar src={calendar.logo} size="md" radius="md" alt={`${calendar.title} logo`} />
          <Button 
            size="xs" 
            variant="default"
            onClick={(e) => {
              e.stopPropagation();
              onSubscribe?.(calendar);
            }}
          >
            Subscribe
          </Button>
        </Group>
        <Text size="md" fw={600} lineClamp={2}>
          {calendar.title}
        </Text>
        <Text size="sm" c="dimmed" lineClamp={2}>
          {calendar.location && `${calendar.location} • `}
          {calendar.description}
        </Text>
      </Stack>
    </Card>
  );
};

const CalendarCardSkeleton = () => {
  return (
    <Card padding="lg" radius="md" withBorder>
      <Stack gap="md">
        <Group justify="space-between" align="flex-start">
          <Skeleton height={48} width={48} radius="md" />
          <Skeleton height={28} width={80} radius="sm" />
        </Group>
        <Stack gap={4}>
          <Skeleton height={16} width="90%" />
          <Skeleton height={16} width="70%" />
        </Stack>
        <Stack gap={4}>
          <Skeleton height={14} width="100%" />
          <Skeleton height={14} width="80%" />
        </Stack>
      </Stack>
    </Card>
  );
};

type CalendarCardType = typeof CalendarCardRoot & {
  Skeleton: typeof CalendarCardSkeleton;
};

const CalendarCard = CalendarCardRoot as CalendarCardType;
CalendarCard.Skeleton = CalendarCardSkeleton;

export { CalendarCard };

