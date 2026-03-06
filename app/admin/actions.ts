'use server';

import { revalidatePath } from 'next/cache';
import { createPost } from '@/lib/posts';

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export async function submitPost(_: { ok: boolean; message: string }, formData: FormData) {
  const title = String(formData.get('title') || '');
  const category = String(formData.get('category') || '');
  const location = String(formData.get('location') || '');
  const excerpt = String(formData.get('excerpt') || '');
  const content = String(formData.get('content') || '');
  const image = String(formData.get('image') || '');
  const featured = formData.get('featured') === 'on';

  if (!title || !category || !location || !excerpt || !content || !image) {
    return { ok: false, message: 'Συμπλήρωσε όλα τα πεδία.' };
  }

  try {
    await createPost({
      slug: slugify(title),
      title,
      category,
      location,
      excerpt,
      content,
      image,
      featured,
      published_at: new Date().toISOString().slice(0, 10)
    });

    revalidatePath('/');
    revalidatePath('/admin');
    return { ok: true, message: 'Το άρθρο δημοσιεύτηκε.' };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : 'Κάτι πήγε λάθος.'
    };
  }
}
