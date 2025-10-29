"use client";

import { Card, Group, Skeleton, Stack, Text, ThemeIcon } from "@mantine/core";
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

type CategoryCardProps = {
  category: Category;
  onClick?: (category: Category) => void;
};

const CategoryCardRoot = ({ category, onClick }: CategoryCardProps) => {
  const Icon = getIcon(category.icon);
  
  return (
    <Card
      padding="md"
      radius="md"
      withBorder
      style={{ cursor: "pointer" }}
      component="button"
      onClick={() => onClick?.(category)}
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
};

const CategoryCardSkeleton = () => {
  return (
    <Card padding="md" radius="md" withBorder>
      <Group gap="md" wrap="nowrap">
        <Skeleton height={40} width={40} radius="md" />
        <Stack gap={4} style={{ flex: 1 }}>
          <Skeleton height={14} width="70%" />
          <Skeleton height={12} width="50%" />
        </Stack>
      </Group>
    </Card>
  );
};

type CategoryCardType = typeof CategoryCardRoot & {
  Skeleton: typeof CategoryCardSkeleton;
};

const CategoryCard = CategoryCardRoot as CategoryCardType;
CategoryCard.Skeleton = CategoryCardSkeleton;

export { CategoryCard };

