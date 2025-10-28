"use client";

import { Card, Group, SimpleGrid, Stack, Tabs, Text, Title } from "@mantine/core";
import { useState } from "react";
import type { Continent, LocalEventsByContinent } from "../types";

export interface LocalEventsTabsProps {
  data: LocalEventsByContinent[];
}

const getCountryFlagEmoji = (countryCode: string): string => {
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
};


export const LocalEventsTabs = ({ data }: LocalEventsTabsProps) => {
  const [activeTab, setActiveTab] = useState<Continent | null>(data[0]?.continent || null);

  return (
    <Stack gap="xl">
      <div>
        <Title order={2} size="h3">
          Explore Local Events
        </Title>
      </div>
      <Tabs value={activeTab} onChange={(value) => setActiveTab(value as Continent)}>
        <Tabs.List style={{ flexWrap: "wrap" }}>
          {data.map((item) => (
            <Tabs.Tab key={item.continent} value={item.continent}>
              {item.continent}
            </Tabs.Tab>
          ))}
        </Tabs.List>

        {data.map((item) => (
          <Tabs.Panel key={item.continent} value={item.continent} pt="xl">
            <SimpleGrid cols={{ base: 2, sm: 3, md: 4 }} spacing={{ base: "sm", md: "lg" }}>
              {item.events.map((event) => (
                <Card
                  key={event.id}
                  padding="md"
                  radius="md"
                  withBorder
                  style={{ cursor: "pointer" }}
                  component="button"
                  onClick={() => console.log(`Navigate to ${event.countryName}`)}
                >
                  <Group gap="md" wrap="nowrap" align="center">
                    <Text size="2rem" style={{ lineHeight: 1 }} role="img" aria-label={`${event.countryName} flag`}>
                      {getCountryFlagEmoji(event.countryCode)}
                    </Text>
                    <Stack ta="left" gap={4} style={{ flex: 1, minWidth: 0 }}>
                      <Text size="md" fw={600} lineClamp={1}>
                        {event.countryName}
                      </Text>
                      <Text size="sm" c="dimmed" lineClamp={1}>
                        {event.eventCount}
                      </Text>
                    </Stack>
                  </Group>
                </Card>
              ))}
            </SimpleGrid>
          </Tabs.Panel>
        ))}
      </Tabs>
    </Stack>
  );
};
