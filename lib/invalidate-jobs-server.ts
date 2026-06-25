
import { revalidatePath, revalidateTag } from 'next/cache';
import { allUserTags } from '@/lib/cache-tags';

/** Purges server cache for dashboard routes after any job CRUD */
export async function invalidateUserJobCaches(
  userId: string,
  jobId?: string
): Promise<void> {
  revalidatePath('/dashboard');
  revalidatePath('/stats');
  revalidatePath('/dashboard/[id]', 'page');

  for (const tag of allUserTags(userId)) {
    revalidateTag(tag, 'max');
  }
}
