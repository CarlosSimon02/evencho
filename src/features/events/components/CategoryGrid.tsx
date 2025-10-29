"use client";

import { SimpleGrid, Stack, Title } from "@mantine/core";
import type { Category } from "../types";
import { CategoryCard } from "./CategoryCard";

type CategoryGridProps = {
  categories: Category[];
  children?: React.ReactNode;
};

type CategoryGridTitleProps = {
  children?: React.ReactNode;
};

type CategoryGridGridProps = {
  children?: React.ReactNode;
};

const CategoryGridRoot = ({ categories, children }: CategoryGridProps) => {
  return (
    <Stack gap="xl">
      {children || (
        <>
          <CategoryGridTitle />
          <CategoryGridGrid>
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </CategoryGridGrid>
        </>
      )}
    </Stack>
  );
};

const CategoryGridTitle = ({ children }: CategoryGridTitleProps) => (
  <div>
    <Title order={2} size="h3">
      {children || "Browse by Category"}
    </Title>
  </div>
);

const CategoryGridGrid = ({ children }: CategoryGridGridProps) => (
  <SimpleGrid 
    cols={{ xs: 2, base: 1, sm: 3, md: 4 }} 
    spacing={{ base: "sm", md: "lg" }}
  >
    {children}
  </SimpleGrid>
);

const CategoryGridSkeleton = () => {
  return (
    <Stack gap="xl">
      <CategoryGridTitle />
      <CategoryGridGrid>
        {Array.from({ length: 8 }).map((_, index) => (
          <CategoryCard.Skeleton key={index} />
        ))}
      </CategoryGridGrid>
    </Stack>
  );
};

type CategoryGridType = typeof CategoryGridRoot & {
  Skeleton: typeof CategoryGridSkeleton;
};

const CategoryGrid = CategoryGridRoot as CategoryGridType
CategoryGrid.Skeleton = CategoryGridSkeleton;

export { CategoryGrid };
