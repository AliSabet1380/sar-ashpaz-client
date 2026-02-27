"use client";

import { serialize, deserialize } from "superjson";
import {
  isServer,
  QueryClientProvider,
  QueryClient,
} from "@tanstack/react-query";

import type { QueryProviderProps } from "@/providers/query-provider/types";

let browserQueryClient: QueryClient | undefined = undefined;

const makeQueryCleint = () =>
  new QueryClient({
    defaultOptions: {
      hydrate: {
        deserializeData: deserialize,
      },
      dehydrate: {
        serializeData: serialize,
      },
      queries: {
        gcTime: 1000 * 60 * 5,
        staleTime: 1000 * 60 * 5,
        retry: 0,
        retryDelay: 0,
      },
    },
  });

const getQueryClient = () => {
  if (isServer) return makeQueryCleint();

  if (!browserQueryClient) browserQueryClient = makeQueryCleint();
  return browserQueryClient;
};

export const QueryProvider = ({ children }: QueryProviderProps) => {
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};
