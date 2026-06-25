'use client';

import { useEffect, useState } from 'react';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import type { Persister } from '@tanstack/react-query-persist-client';
import {
  createQueryClient,
  PERSIST_BUSTER,
} from '@/lib/query-client';
import {
  buildLocalStoragePersister,
  noopPersister,
  shouldPersistQuery,
} from '@/lib/query-persist';


export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => createQueryClient());
  const [persister, setPersister] = useState<Persister>(noopPersister);

  // Attach localStorage persister after hydration (noop on SSR/first frame)
  useEffect(() => {
    const real = buildLocalStoragePersister();
    if (real) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- calendar-proven persist attach
      setPersister(real);
    }
  }, []);

  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister,
        maxAge: 24 * 60 * 60 * 1_000,
        buster: PERSIST_BUSTER,
        dehydrateOptions: {
          shouldDehydrateQuery: (query) =>
            shouldPersistQuery(query) && query.state.status === 'success',
        },
      }}
    >
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </PersistQueryClientProvider>
  );
}
