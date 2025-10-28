"use client";

import { SimpleGrid, Card, Skeleton, Stack, Title, Group } from "@mantine/core";

export const CategoryGridSkeleton = () => {
  return (
    <Stack gap="xl">
      <div>
        <Title order={2} size="h3">
          Browse by Category
        </Title>
      </div>
      <SimpleGrid cols={{ base: 2, sm: 3, md: 4 }} spacing={{ base: "sm", md: "lg" }}>
        {Array.from({ length: 8 }).map((_, index) => (
          <Card key={index} padding="md" radius="md" withBorder>
            <Group gap="md" wrap="nowrap">
              <Skeleton height={40} width={40} radius="md" />
              <Stack gap={4} style={{ flex: 1 }}>
                <Skeleton height={14} width="70%" />
                <Skeleton height={12} width="50%" />
              </Stack>
            </Group>
          </Card>
        ))}
      </SimpleGrid>
    </Stack>
  );
};
