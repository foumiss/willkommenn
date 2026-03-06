import { notFound } from 'next/navigation';
import { getPostBySlug, getPosts } from '@/lib/posts';

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const paragraphs = post.content.split('\n\n');

  return (
    <article>
      <section
        className="mx-auto mt-8 max-w-7xl overflow-hidden rounded-[36px] bg-cover bg-center px-8 py-20 md:px-14"
        style={{ backgroundImage: `linear-gradient(to top, rgba(16,19,26,.78), rgba(16,19,26,.22)), url(${post.image})` }}
      >
        <p className="text-xs uppercase tracking-[0.32em] text-[#f1ddbb]">{post.category} · {post.location}</p>
        <h1 className="mt-4 max-w-4xl font-serif text-4xl leading-tight text-white md:text-6xl">{post.title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-white/82">{post.excerpt}</p>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-14">
        <div className="prose-content">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>
    </article>
  );
}
