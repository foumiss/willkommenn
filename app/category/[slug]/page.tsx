import { notFound } from 'next/navigation';
import { PostCard } from '@/components/PostCard';
import { getPostsByCategory } from '@/lib/posts';

const labels: Record<string, string> = {
  proorismoi: 'Προορισμοί',
  'geyseis-topikes-spesialite': 'Γεύσεις & Τοπικές Σπεσιαλιτέ',
  pota: 'Ποτά'
};

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const posts = await getPostsByCategory(params.slug);
  const label = labels[params.slug];

  if (!posts.length || !label) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <p className="text-xs uppercase tracking-[0.32em] text-gold">Category</p>
      <h1 className="mt-4 font-serif text-5xl text-ink">{label}</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-ink/75">
        Σελίδα κατηγορίας με magazine layout, ώστε να θυμίζει editorial section και όχι απλή λίστα blog posts.
      </p>
      <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
