import { mergeRouters, router } from "./trpc";

export const appRouter = mergeRouters(
  router({}),
);

export type AppRouter = typeof appRouter;
