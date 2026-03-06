import Link from 'next/link';
import { Post } from '@/lib/types';

export function Hero({ lead, side }: { lead: Post; side: Post[] }) {
  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-6 pt-8 lg:grid-cols-[1.45fr,0.85fr]">
      <article
        className="relative min-h-[520px] overflow-hidden rounded-[36px] bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(to top, rgba(16,19,26,.78), rgba(16,19,26,.18)), url(${lead.image})` }}
      >
        <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
          <p className="text-xs uppercase tracking-[0.28em] text-[#f1ddbb]">Cover story · {lead.location}</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-white md:text-6xl">
            {lead.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/84">{lead.excerpt}</p>
          <Link
            href={`/post/${lead.slug}`}
            className="mt-7 inline-flex rounded-full border border-white/30 bg-white/12 px-6 py-3 text-sm uppercase tracking-[0.18em] text-white backdrop-blur transition hover:bg-white/20"
          >
            Διαβάστε το άρθρο
          </Link>
        </div>
      </article>

      <div className="grid gap-6">
        {side.map((post) => (
          <article
            key={post.slug}
            className="grid overflow-hidden rounded-[28px] border border-black/10 bg-white shadow-soft md:grid-cols-[0.95fr,1.05fr]"
          >
            <div className="min-h-[220px] bg-cover bg-center" style={{ backgroundImage: `url(${post.image})` }} />
            <div className="p-6">
              <p className="text-xs uppercase tracking-[0.28em] text-gold">{post.category}</p>
              <h2 className="mt-3 font-serif text-2xl leading-tight text-ink">{post.title}</h2>
              <p className="mt-3 text-sm leading-7 text-ink/75">{post.excerpt}</p>
              <Link href={`/post/${post.slug}`} className="mt-5 inline-block text-xs uppercase tracking-[0.18em] text-ink/60">
                Read story
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
