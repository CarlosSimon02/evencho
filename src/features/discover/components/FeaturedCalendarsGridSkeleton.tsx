"use client";

import { SimpleGrid, Card, Skeleton, Stack, Group, Title, Box } from "@mantine/core";

export const FeaturedCalendarsGridSkeleton = () => {
  return (
    <Stack gap="xl">
      <div>
        <Title order={2} size="h3">
          Featured Calendars
        </Title>
      </div>
      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing={{ base: "sm", md: "lg" }}>
        {Array.from({ length: 6 }).map((_, index) => (
          <Card key={index} padding="lg" radius="md" withBorder>
            <Stack gap="md">
              <Group justify="space-between" align="flex-start">
                <Skeleton height={48} width={48} radius="md" />
                <Skeleton height={28} width={80} radius="sm" />
              </Group>
              <Box>
                <Skeleton height={16} width="90%" mb={4} />
                <Skeleton height={16} width="70%" />
              </Box>
              <Box>
                <Skeleton height={14} width="100%" mb={4} />
                <Skeleton height={14} width="80%" />
              </Box>
            </Stack>
          </Card>
        ))}
      </SimpleGrid>
    </Stack>
  );
};
