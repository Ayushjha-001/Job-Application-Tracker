'use client';

import type { QueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib/query-keys';

export function invalidateAllJobQueries(
  queryClient: QueryClient,
  jobId?: string
): void {
  void queryClient.invalidateQueries({ queryKey: queryKeys.jobs.all });
  void queryClient.invalidateQueries({ queryKey: queryKeys.stats.all });
  void queryClient.invalidateQueries({ queryKey: queryKeys.charts.all });
  void queryClient.invalidateQueries({ queryKey: queryKeys.jobs.filterOptions });

  if (jobId) {
    void queryClient.invalidateQueries({
      queryKey: queryKeys.job.detail(jobId),
    });
  }
}