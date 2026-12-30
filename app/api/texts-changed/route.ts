import { revalidatePath } from 'next/cache';
import type { NextRequest } from 'next/server';
import { parseBody } from 'next-sanity/webhook';

const isSignedBySanity = async (request: NextRequest) => {
  try {
    const { isValidSignature } = await parseBody(
      request,
      process.env.SANITY_WEBHOOK_SECRET,
    );
    return isValidSignature === true;
  } catch (error) {
    // Sanity always sends JSON, so any other body comes from someone else
    if (error instanceof SyntaxError) return false;
    throw error;
  }
};

export const POST = async (request: NextRequest) => {
  if (!(await isSignedBySanity(request))) {
    return new Response('Invalid signature', { status: 401 });
  }

  revalidatePath('/', 'layout');
  console.log('Texts changed in Sanity, pages renewed');
  return new Response('Pages renewed');
};
