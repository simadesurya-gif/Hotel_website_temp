import { createClient, type SanityClient } from 'next-sanity';

export const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? '';
export const sanityDataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const sanityApiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-02-19';

/** Sanity hanya aktif bila project ID diisi (bukan string kosong / placeholder). */
export const sanityEnabled = sanityProjectId.length > 0 && sanityProjectId !== 'placeholder';

export const sanityClient: SanityClient | null = sanityEnabled
  ? createClient({
      projectId: sanityProjectId,
      dataset: sanityDataset,
      apiVersion: sanityApiVersion,
      token: process.env.SANITY_API_READ_TOKEN || undefined,
      useCdn: !process.env.SANITY_API_READ_TOKEN,
      perspective: 'published',
    })
  : null;
