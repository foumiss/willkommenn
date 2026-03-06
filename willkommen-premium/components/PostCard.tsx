import Link from 'next/link';
import { Post } from '@/lib/types';

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group overflow-hidden rounded-[28px] border border-black/10 bg-white shadow-soft transition hover:-translate-y-1">
      <div
        className="h-64 bg-cover bg-center"
        style={{ backgroundImage: `url(${post.image})` }}
      />
      <div className="p-6">
        <p className="text-xs uppercase tracking-[0.28em] text-gold">{post.category}</p>
        <h3 className="mt-3 font-serif text-2xl leading-tight text-ink transition group-hover:text-black">
          <Link href={`/post/${post.slug}`}>{post.title}</Link>
        </h3>
        <p className="mt-4 text-sm leading-7 text-ink/75">{post.excerpt}</p>
        <div className="mt-6 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-ink/55">
          <span>{post.location}</span>
          <Link href={`/post/${post.slug}`}>Read story</Link>
        </div>
      </div>
    </article>
  );
}
