"use client";

import { Container, Stack, Text, Title } from "@mantine/core";
import { Suspense, use } from "react";
import {
  CategoryGrid,
  CategoryGridSkeleton,
  FeaturedCalendarsGrid,
  FeaturedCalendarsGridSkeleton,
  LocalEventsTabs,
  LocalEventsTabsSkeleton,
} from "../components";
import { loadCategories, loadFeaturedCalendars, loadLocalEvents } from "../utils/placeholderData";

const CategoriesSection = () => {
  const categories = use(loadCategories());
  return <CategoryGrid categories={categories} />;
};

const FeaturedCalendarsSection = () => {
  const calendars = use(loadFeaturedCalendars());
  return <FeaturedCalendarsGrid calendars={calendars} />;
};

const LocalEventsSection = () => {
  const localEvents = use(loadLocalEvents());
  return <LocalEventsTabs data={localEvents} />;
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

        <Suspense fallback={<CategoryGridSkeleton />}>
          <CategoriesSection />
        </Suspense>

        <Suspense fallback={<FeaturedCalendarsGridSkeleton />}>
          <FeaturedCalendarsSection />
        </Suspense>

        <Suspense fallback={<LocalEventsTabsSkeleton />}>
          <LocalEventsSection />
        </Suspense>
      </Stack>
    </Container>
  );
};
