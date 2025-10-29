"use client";

import { ScrollableTabs } from "@/components/ScrollableTabs";
import { SimpleGrid, Stack, Title } from "@mantine/core";
import { useState } from "react";
import type { LocalEventsByContinent } from "../types";
import { LocalEventCard } from "./LocalEventCard";

type LocalEventsTabsProps = {
  data: LocalEventsByContinent[];
  children?: React.ReactNode;
};

type LocalEventsTabsTitleProps = {
  children?: React.ReactNode;
};

type LocalEventsTabsGridProps = {
  children?: React.ReactNode;
};

type LocalEventsTabsContentProps = {
  continent: string;
  events: Array<{
    id: string;
    countryCode: string;
    countryName: string;
    eventCount: string;
  }>;
  onCountryClick?: (countryName: string) => void;
};

const LocalEventsTabsRoot = ({ data, children }: LocalEventsTabsProps) => {
  const [activeTab, setActiveTab] = useState<string>(data[0]?.continent || "");

  if (!data || data.length === 0) return null;

  return (
    <Stack gap="xl">
      {children || (
        <>
          <LocalEventsTabsTitle />
          <ScrollableTabs value={activeTab} onTabChange={setActiveTab}>
            <ScrollableTabs.List>
              {data.map((item) => (
                <ScrollableTabs.Tab key={item.continent} value={item.continent}>
                  {item.continent}
                </ScrollableTabs.Tab>
              ))}
            </ScrollableTabs.List>

            {data.map((item) => (
              <ScrollableTabs.Panel key={item.continent} value={item.continent}>
                <LocalEventsTabsContent 
                  continent={item.continent}
                  events={item.events}
                />
              </ScrollableTabs.Panel>
            ))}
          </ScrollableTabs>
        </>
      )}
    </Stack>
  );
};

const LocalEventsTabsTitle = ({ children }: LocalEventsTabsTitleProps) => (
  <div>
    <Title order={2} size="h3">
      {children || "Explore Local Events"}
    </Title>
  </div>
);

const LocalEventsTabsGrid = ({ children }: LocalEventsTabsGridProps) => (
  <SimpleGrid 
    cols={{ base: 2, sm: 3, md: 4 }} 
    spacing={{ base: "sm", md: "lg" }}
    pt="lg"
  >
    {children}
  </SimpleGrid>
);

const LocalEventsTabsContent = ({ 
  events, 
  onCountryClick 
}: LocalEventsTabsContentProps) => {
  return (
    <LocalEventsTabsGrid>
      {events.map((event) => (
        <LocalEventCard
          key={event.id}
          countryCode={event.countryCode}
          countryName={event.countryName}
          eventCount={event.eventCount}
          onClick={onCountryClick}
        />
      ))}
    </LocalEventsTabsGrid>
  );
};

const LocalEventsTabsSkeleton = () => {
  return (
    <Stack gap="xl">
      <LocalEventsTabsTitle />
      <LocalEventsTabsGrid>
        {Array.from({ length: 8 }).map((_, index) => (
          <LocalEventCard.Skeleton key={index} />
        ))}
      </LocalEventsTabsGrid>
    </Stack>
  );
};

type LocalEventsTabsType = typeof LocalEventsTabsRoot & {
  Skeleton: typeof LocalEventsTabsSkeleton;
};

const LocalEventsTabs = LocalEventsTabsRoot as LocalEventsTabsType;
LocalEventsTabs.Skeleton = LocalEventsTabsSkeleton;

export { LocalEventsTabs };
