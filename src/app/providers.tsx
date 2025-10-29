"use client";

import { TrpcProvider } from "@/contexts";
import { createTheme, MantineProvider } from "@mantine/core";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import * as React from "react";

const theme = createTheme({
  primaryColor: "green",
});

type ProvidersProps = {
  children: React.ReactNode;
};

export const Providers = ({ children }: ProvidersProps) => {
  return (
    <TrpcProvider>
      <MantineProvider defaultColorScheme="dark" theme={theme}>
        {children}
      {process.env.NODE_ENV !== "production" ? <ReactQueryDevtools /> : null}
      </MantineProvider>
    </TrpcProvider>
  );
};
