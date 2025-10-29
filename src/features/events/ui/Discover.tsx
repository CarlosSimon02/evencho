"use client";

import { FeaturedCalendarsGrid } from "@/features/calendar";
import { Container, Stack, Text, Title } from "@mantine/core";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Suspense } from "react";
import {
  CategoryGrid,
  LocalEventsTabs,
} from "../components";
import { Calendar, Category, LocalEventsByContinent } from "../types";
import { loadCategories, loadFeaturedCalendars, loadLocalEvents } from "../utils/placeholderData";

export const CategoriesSection = () => {
  const { data: categories } = useSuspenseQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: () => loadCategories(),
  });

  return <CategoryGrid categories={categories!} />;
};

export const FeaturedCalendarsSection = () => {
  const { data: calendars } = useSuspenseQuery<Calendar[]>({
    queryKey: ["featuredCalendars"],
    queryFn: () => loadFeaturedCalendars(),
  });

  return <FeaturedCalendarsGrid calendars={calendars!} />;
};

export const LocalEventsSection = () => {
  const { data: localEvents } = useSuspenseQuery<LocalEventsByContinent[]>({
    queryKey: ["localEvents"],
    queryFn: () => loadLocalEvents(),
  });

  return <LocalEventsTabs data={localEvents!} />;
};

export const Discover = () => {
  return (
    <Container size="md" py={{ base: "xl", md: "2rem" }}>
      <Stack gap="3rem">
        <Stack gap="md">
          <Title order={1}>Discover Events</Title>
          <Text size="md" c="dimmed">
            Explore exciting events happening around the world. Find your next experience by browsing categories,
            featured calendars, or local events in your region.
          </Text>
        </Stack>

        <Suspense fallback={<CategoryGrid.Skeleton />}>
          <CategoriesSection />
        </Suspense>

        <Suspense fallback={<FeaturedCalendarsGrid.Skeleton />}>
          <FeaturedCalendarsSection />
        </Suspense>

        <Suspense fallback={<LocalEventsTabs.Skeleton />}>
          <LocalEventsSection />
        </Suspense>
      </Stack>
    </Container>
  );
};
