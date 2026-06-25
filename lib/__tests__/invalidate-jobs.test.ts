import { describe, expect, it, vi, beforeEach } from 'vitest';
import { QueryClient } from '@tanstack/react-query';
import {invalidateAllJobQueries} from '@/lib/invalidate-jobs';
import { queryKeys } from '@/lib/query-keys';

describe('invalidateAllJobQueries', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    queryClient = new QueryClient();
    vi.spyOn(queryClient, 'invalidateQueries');
  });

  it('invalidates jobs, stats, and charts query roots', () => {
    invalidateAllJobQueries(queryClient, undefined, );

    expect(queryClient.invalidateQueries).toHaveBeenCalledWith({
      queryKey: queryKeys.jobs.all,
    });
    expect(queryClient.invalidateQueries).toHaveBeenCalledWith({
      queryKey: queryKeys.stats.all,
    });
    expect(queryClient.invalidateQueries).toHaveBeenCalledWith({
      queryKey: queryKeys.charts.all,
    });
    expect(queryClient.invalidateQueries).toHaveBeenCalledWith({
      queryKey: queryKeys.jobs.filterOptions,
    });
  });

 
});
