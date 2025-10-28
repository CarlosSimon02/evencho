"use client";

import { Avatar, Button, Card, Group, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import type { FeaturedCalendar } from "../types";

export interface FeaturedCalendarsGridProps {
  calendars: FeaturedCalendar[];
}

export const FeaturedCalendarsGrid = ({ calendars }: FeaturedCalendarsGridProps) => {
  return (
    <Stack gap="xl">
      <div>
        <Title order={2} size="h3">
          Featured Calendars
        </Title>
      </div>
      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing={{ base: "sm", md: "lg" }}>
        {calendars.map((calendar) => (
          <Card key={calendar.id} padding="lg" radius="md" withBorder>
            <Stack gap="md">
              <Group justify="space-between" align="flex-start">
                <Avatar src={calendar.logo} size="md" radius="md" alt={`${calendar.title} logo`} />
                <Button size="xs" variant="default">
                  Subscribe
                </Button>
              </Group>
              <Text
                size="md"
                fw={600}
                lineClamp={2}
              >
                {calendar.title}
              </Text>
              <Text
                size="sm"
                c="dimmed"
                lineClamp={2}
              >
                {calendar.location && `${calendar.location} • `}
                {calendar.description}
              </Text>
            </Stack>
          </Card>
        ))}
      </SimpleGrid>
    </Stack>
  );
};
