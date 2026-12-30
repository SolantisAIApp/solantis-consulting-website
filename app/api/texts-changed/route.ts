import { revalidatePath } from 'next/cache';
import type { NextRequest } from 'next/server';
import { parseBody } from 'next-sanity/webhook';

export const POST = async (request: NextRequest) => {
  const { isValidSignature } = await parseBody(
    request,
    process.env.SANITY_WEBHOOK_SECRET,
  );
  if (!isValidSignature) {
    return new Response('Invalid signature', { status: 401 });
  }

  revalidatePath('/', 'layout');
  console.log('Texts changed in Sanity, pages renewed');
  return new Response('Pages renewed');
};
