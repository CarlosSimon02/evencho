---
trigger: manual
---

# UI Implementation Rules — Evencho

A concise, actionable README of UI rules for the Evencho project. Use this as the single-source guide for component structure, styling, responsiveness, and development conventions.

---

## Table of Contents

1. [Project layout](#project-layout)
2. [Principles](#principles)
3. [Responsive & sizing](#responsive--sizing)
4. [Theming & color](#theming--color)
5. [Component rules](#component-rules)
6. [Data & loading](#data--loading)
7. [Forms & layout](#forms--layout)
8. [Dev checklist](#dev-checklist)
9. [Anti-patterns](#anti-patterns)
10. [Examples](#examples)
11. [Usage](#usage)

---

## Project layout

Feature-first structure (recommended):

```
src/
├─ components/        # global UI primitives (Button, Input, Card)
├─ core/              # domain logic, interfaces, schemas
├─ data/              # repos, models, datasources
├─ hooks/             # shared hooks (useAuth, useToast)
└─ features/
   └─ {feature}/
      ├─ components/  # feature UI
      ├─ hooks/       # feature hooks
      ├─ types/       # feature types
      ├─ utils/       # feature helpers
      ├─ pages/       # optional feature pages
      └─ index.ts
```

* Global components → `src/components/`
* Shared hooks → `src/hooks/`
* Domain logic → `src/core/`
* Data layer → `src/data/`

---

## Principles

* **Presentational first:** keep UI components dumb and focused on rendering.
* **KISS & DRY:** keep components simple; extract repeated logic.
* **Mantine:** use Mantine primitives; minimal custom CSS.
* **Feature-scope:** components default to their feature folder.
* **Accessibility:** touch targets ≥ 44px; legible font sizes.

---

## Responsive & sizing

* **Mobile-first:** use Mantine breakpoints (xs/sm/md/lg/xl).
* **Relative units only:** prefer `rem`, `em`, `%`. Use `px` only for 1px borders or unavoidable third-party constraints.
* **Use Mantine tokens** (xs, sm, md, lg, xl) for spacing and fonts.
* **Simple responsive patterns:** stacked on mobile → grids on larger screens.

**Grid example:**

```tsx
<SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing={{ base: 'sm', md: 'lg' }}>
  <EventCard/>...
</SimpleGrid>
```

---

## Theming & color

* Primary color is **green** (set in `MantineProvider`). No need to pass `color="green"` everywhere — only when a specific shade or gradient is required.

---

## Component rules

* Add `"use client"` for interactive components.
* Export typed props using separate interfaces.
* Single responsibility: components do one thing well.
* Avoid premature optimizations (`useMemo`, `useCallback`, `React.memo`) unless necessary.

**Props pattern:**

```ts
export interface EventCardProps { event: EventDto; onEdit: (id: string) => void }
export const EventCard = ({ event, onEdit }: EventCardProps) => ( /* ... */ )
```

---

## Data & loading

* Fake data (1s delay) is acceptable for prototypes.
* Use React `Suspense` for loading boundaries with meaningful fallback UI.
* Prefer TanStack Query `useSuspenseQuery` for cached data fetching in prototypes.

---

## Forms & layout

* Stack form fields on mobile; use `Grid` for side-by-side fields on larger screens.
* Group action buttons right-aligned on desktop and centered on mobile.
* Use clear labels, placeholders, and minimal inputs.

---

## Dev checklist

**Before coding**

* Pick feature folder.
* Decide global vs feature component.

**During**

* Add `"use client"` for interactive files.
* Use Mantine components & tokens.
* Keep files small and typed.

**After**

* DRY check: extract shared loading/error UI.
* KISS check: remove unnecessary props.
* Verify type-safety.

---

## Anti-patterns (avoid)

* Over-commenting trivial code.
* Large prop lists and complex per-component responsibilities.
* Premature memoization everywhere.
* Duplicate loading/error UI — extract one shared component.

---

## Examples (minimal)

**EventCard**

```tsx
"use client";
import { Card, Text, Group } from '@mantine/core';

export interface EventCardProps { event: Event; onEdit: (id: string) => void }
export const EventCard = ({ event, onEdit }: EventCardProps) => (
  <Card padding="lg" radius="md" withBorder>
    <Text size="lg" fw={500}>{event.title}</Text>
    <Text size="sm" c="dimmed" mt="xs">{event.description}</Text>
    <Group justify="space-between" mt="md">
      <Text size="sm" c="dimmed">{new Date(event.date).toLocaleDateString()}</Text>
      <Group><button onClick={() => onEdit(event.id)}>Edit</button></Group>
    </Group>
  </Card>
);
```

---

## Usage

Drop this file at your repo root as `README.md` or inside `docs/`. Keep it short — use it as the go-to reference for UI contributors.

---

*If you want, I can also generate a compact `CONTRIBUTING.md`, a single-file `style-guide.md`, or export this as a downloadable markdown file.*
