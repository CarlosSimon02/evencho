"use client";

import { Card, Group, SimpleGrid, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import {
  IconBarbell,
  IconCircle,
  IconCoffee,
  IconCurrencyBitcoin,
  IconDeviceLaptop,
  IconHeartbeat,
  IconLeaf,
  IconPalette,
  IconRobot,
} from "@tabler/icons-react";
import type { Category } from "../types";

export interface CategoryGridProps {
  categories: Category[];
}

const iconMap: Record<string, React.ComponentType<{ size?: number | string; stroke?: number }>> = {
  tech: IconDeviceLaptop,
  food: IconCoffee,
  ai: IconRobot,
  arts: IconPalette,
  climate: IconLeaf,
  fitness: IconBarbell,
  wellness: IconHeartbeat,
  crypto: IconCurrencyBitcoin,
};

const getIcon = (iconKey: string) => {
  const Icon = iconMap[iconKey] || IconCircle;
  return Icon;
};

export const CategoryGrid = ({ categories }: CategoryGridProps) => {
  return (
    <Stack gap="xl">
      <div>
        <Title order={2} size="h3">
          Browse by Category
        </Title>
      </div>
      <SimpleGrid cols={{ xs: 2, base: 1, sm: 3, md: 4 }} spacing={{ base: "sm", md: "lg" }}>
        {categories.map((category) => {
          const Icon = getIcon(category.icon);
          return (
            <Card
              key={category.id}
              padding="md"
              radius="md"
              withBorder
              style={{ cursor: "pointer" }}
              component="button"
              onClick={() => console.log(`Navigate to ${category.name}`)}
            >
              <Group gap="md" wrap="nowrap">
                <ThemeIcon size="lg" radius="md" variant="light" color={category.color}>
                  <Icon size={20} stroke={1.5} aria-hidden="true" />
                </ThemeIcon>
                <Stack ta="left" gap={4} style={{ flex: 1, minWidth: 0 }}>
                  <Text size="md" fw={600} lineClamp={1}>
                    {category.name}
                  </Text>
                  <Text size="sm" c="dimmed" lineClamp={1}>
                    {category.eventCount}
                  </Text>
                </Stack>
              </Group>
            </Card>
          );
        })}
      </SimpleGrid>
    </Stack>
  );
};
