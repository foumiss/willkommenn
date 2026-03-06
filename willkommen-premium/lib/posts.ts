import { samplePosts } from './sample-posts';
import { hasSupabase, supabase } from './supabase';
import { Post } from './types';

function sortPosts(posts: Post[]) {
  return [...posts].sort(
    (a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
  );
}

export async function getPosts(): Promise<Post[]> {
  if (!hasSupabase || !supabase) {
    return sortPosts(samplePosts);
  }

  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .order('published_at', { ascending: false });

  if (error || !data?.length) {
    return sortPosts(samplePosts);
  }

  return data as Post[];
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  const posts = await getPosts();
  return posts.find((post) => post.slug === slug);
}

const categorySlugs: Record<string, string> = {
  'Προορισμοί': 'proorismoi',
  'Γεύσεις & Τοπικές Σπεσιαλιτέ': 'geyseis-topikes-spesialite',
  'Ποτά': 'pota'
};

export async function getPostsByCategory(categorySlug: string) {
  const posts = await getPosts();
  return posts.filter((post) => categorySlugs[post.category] === categorySlug);
}

export async function createPost(post: Post) {
  if (!hasSupabase || !supabase) {
    throw new Error('Δεν υπάρχει σύνδεση με Supabase. Πρόσθεσε env vars στο Vercel ή τοπικά.');
  }

  const { error } = await supabase.from('posts').insert(post);

  if (error) {
    throw new Error(error.message);
  }
}
