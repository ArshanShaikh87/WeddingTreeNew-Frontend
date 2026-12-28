import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID;
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';

export const client = projectId
  ? createClient({ projectId, dataset, apiVersion: '2026-12-01', useCdn: true })
  : null;

export const urlFor = source => createImageUrlBuilder(client).image(source).auto('format');