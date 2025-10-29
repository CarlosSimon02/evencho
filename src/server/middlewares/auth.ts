import { t as tInstance } from "@/server/init";

export const createAuthMiddleware = (t: typeof tInstance) => {
  return t.middleware(async ({ next }) => {
    return next();
  });
};

export const createNonGuestMiddleware = (t: typeof tInstance) => {
  return t.middleware(async ({ next }) => {
   
    return next();
  });
};
