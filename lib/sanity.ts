import { draftMode } from 'next/headers';
import { createClient } from 'next-sanity';

const client = createClient({
  projectId: '969qmoru',
  dataset: 'production',
  apiVersion: '2026-03-01',
  useCdn: false,
  perspective: 'published',
});

export const fetchTexts = async (query: string) => {
  const { isEnabled: isDraftMode } = await draftMode();
  const token = process.env.SANITY_API_READ_TOKEN;
  const options =
    isDraftMode && token ? ({ perspective: 'drafts', token } as const) : {};
  const texts = await client.fetch<unknown>(query, {}, options);
  return texts;
};
