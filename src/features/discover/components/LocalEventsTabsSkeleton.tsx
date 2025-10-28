"use client";

import { Card, Group, SimpleGrid, Skeleton, Stack, Tabs, Title } from "@mantine/core";
import type { Continent } from "../types";

const continents: Continent[] = ["Asia & Pacific", "Europe", "Africa", "North America", "South America"];

export const LocalEventsTabsSkeleton = () => {
  return (
    <Stack gap="xl">
      <div>
        <Title order={2} size="h3">
          Explore Local Events
        </Title>
      </div>
      <Tabs defaultValue={continents[0]}>
        <Tabs.List style={{ flexWrap: "wrap" }}>
          {continents.map((continent) => (
            <Tabs.Tab key={continent} value={continent}>
              {continent}
            </Tabs.Tab>
          ))}
        </Tabs.List>

        <Tabs.Panel value={continents[0]} pt="xl">
          <SimpleGrid cols={{ base: 2, sm: 3, md: 4 }} spacing={{ base: "sm", md: "lg" }}>
            {Array.from({ length: 8 }).map((_, index) => (
              <Card key={index} padding="md" radius="md" withBorder>
                <Group gap="md" wrap="nowrap" align="center">
                  <Skeleton height={40} width={40} radius="md" />
                  <Stack gap={4} style={{ flex: 1 }}>
                    <Skeleton height={14} width="80%" />
                    <Skeleton height={12} width="60%" />
                  </Stack>
                </Group>
              </Card>
            ))}
          </SimpleGrid>
        </Tabs.Panel>
      </Tabs>
    </Stack>
  );
};
