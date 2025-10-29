"use client";

import type { Calendar } from "@/features/events/types";
import { SimpleGrid, Stack, Title } from "@mantine/core";
import { CalendarCard } from "./CalendarCard";

type FeaturedCalendarsGridProps = {
  calendars: Calendar[];
  children?: React.ReactNode;
};

type FeaturedCalendarsGridTitleProps = {
  children?: React.ReactNode;
};

type FeaturedCalendarsGridGridProps = {
  children?: React.ReactNode;
};

const FeaturedCalendarsGridRoot = ({ calendars, children }: FeaturedCalendarsGridProps) => {
  return (
    <Stack gap="xl">
      {children || (
        <>
          <FeaturedCalendarsGridTitle />
          <FeaturedCalendarsGridGrid>
            {calendars.map((calendar) => (
              <CalendarCard key={calendar.id} calendar={calendar} />
            ))}
          </FeaturedCalendarsGridGrid>
        </>
      )}
    </Stack>
  );
};

const FeaturedCalendarsGridTitle = ({ children }: FeaturedCalendarsGridTitleProps) => (
  <div>
    <Title order={2} size="h3">
      {children || "Featured Calendars"}
    </Title>
  </div>
);

const FeaturedCalendarsGridGrid = ({ children }: FeaturedCalendarsGridGridProps) => (
  <SimpleGrid 
    cols={{ base: 1, sm: 2, md: 3 }} 
    spacing={{ base: "sm", md: "lg" }}
  >
    {children}
  </SimpleGrid>
);

const FeaturedCalendarsGridSkeleton = () => {
  return (
    <Stack gap="xl">
      <FeaturedCalendarsGridTitle />
      <FeaturedCalendarsGridGrid>
        {Array.from({ length: 6 }).map((_, index) => (
          <CalendarCard.Skeleton key={index} />
        ))}
      </FeaturedCalendarsGridGrid>
    </Stack>
  );
};

type FeaturedCalendarsGridType = typeof FeaturedCalendarsGridRoot & {
  Title: typeof FeaturedCalendarsGridTitle;
  Grid: typeof FeaturedCalendarsGridGrid;
  Skeleton: typeof FeaturedCalendarsGridSkeleton;
};

const FeaturedCalendarsGrid = FeaturedCalendarsGridRoot as FeaturedCalendarsGridType;
FeaturedCalendarsGrid.Title = FeaturedCalendarsGridTitle;
FeaturedCalendarsGrid.Grid = FeaturedCalendarsGridGrid;
FeaturedCalendarsGrid.Skeleton = FeaturedCalendarsGridSkeleton;

export { FeaturedCalendarsGrid };
