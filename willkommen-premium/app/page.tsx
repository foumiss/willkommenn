import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { PostCard } from '@/components/PostCard';
import { getPosts } from '@/lib/posts';

export default async function HomePage() {
  const posts = await getPosts();
  const lead = posts[0];
  const side = posts.slice(1, 3);
  const latest = posts.slice(3);

  return (
    <div className="pb-10">
      <section className="mx-auto max-w-7xl px-6 pt-8">
        <div className="rounded-[30px] border border-black/10 bg-[#f5efe5] px-6 py-4 text-sm text-ink/72 md:flex md:items-center md:justify-between">
          <p>Travel magazine εμπνευσμένο από την editorial αισθητική του travel.gr, με δικό του καθαρό layout.</p>
          <Link href="/admin" className="mt-2 inline-block text-xs uppercase tracking-[0.2em] text-ink md:mt-0">
            Δημοσίευση νέου άρθρου
          </Link>
        </div>
      </section>

      <Hero lead={lead} side={side} />

      <section className="mx-auto mt-16 grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.1fr,0.9fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-gold">Most loved stories</p>
          <h2 className="mt-4 font-serif text-4xl text-ink">Ιστορίες με ταξιδιωτικό βλέμμα, γεύση και τόπο.</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {latest.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>

        <aside className="space-y-6 rounded-[30px] border border-black/10 bg-white p-7 shadow-soft">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-gold">Editorial note</p>
            <h3 className="mt-3 font-serif text-3xl text-ink">Σαν travel.gr σε λογική, αλλά δικό σου.</h3>
            <p className="mt-4 text-sm leading-7 text-ink/75">
              Η δομή δίνει βάρος σε cover story, πλούσια κάρτα άρθρων και καθαρές κατηγορίες ώστε να έχεις εικόνα περιοδικού και όχι απλό blog.
            </p>
          </div>
          <div className="rounded-[26px] bg-[#10131a] p-7 text-white">
            <p className="text-xs uppercase tracking-[0.32em] text-[#f1ddbb]">Sections</p>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-white/78">
              <li>Προορισμοί με δυνατό cover story</li>
              <li>Γαστρονομία και τοπικές σπεσιαλιτέ</li>
              <li>Ποτά και μικρές αποδράσεις</li>
              <li>Admin φόρμα για νέα άρθρα</li>
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}
