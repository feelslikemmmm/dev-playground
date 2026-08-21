'use server';

import { revalidatePath, revalidateTag } from 'next/cache';

export async function refreshRates() {
  revalidateTag('rates');
}

export async function refreshPage() {
  revalidatePath('/06-caching');
}
