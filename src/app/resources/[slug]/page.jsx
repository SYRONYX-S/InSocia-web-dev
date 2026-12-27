import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ParallaxMedia, ScrollReveal } from '@/components/common/MotionPrimitives';
import SmoothImage from '@/components/common/SmoothImage';
import { blogArticles, getBlogBySlug } from '@/data/blogsData';

export async function generateStaticParams() {
  return blogArticles.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: 'Article Not Found' };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const currentIdx = blogArticles.findIndex((b) => b.slug === slug);
  const nextPost = blogArticles[(currentIdx + 1) % blogArticles.length];
  const otherPosts = blogArticles.filter((b) => b.slug !== slug).slice(0, 4);

  return (
    <article className="bg-white">
      {/* Header matching max-w-7xl site container */}
      <header className="bg-[#F7F6F3] border-b border-neutral-200">
        <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-12 sm:py-16 space-y-5">
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-ink-muted hover:text-primary-600 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Knowledge Hub</span>
          </Link>

          <div className="text-xs font-semibold uppercase tracking-widest text-primary-600">
            {post.category} · <span className="text-ink-muted">{post.readTime}</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-bold text-ink leading-tight max-w-5xl">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-ink-soft leading-relaxed max-w-4xl">
            {post.excerpt}
          </p>
        </div>
      </header>

      {/* Main Content Grid matching max-w-7xl site container */}
      <div className="w-[92%] max-w-[1640px] mx-auto px-2 sm:px-4 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-10">
          <ParallaxMedia className="aspect-[16/9] rounded-lg border border-neutral-200 bg-neutral-200">
            <SmoothImage
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover scale-110"
            />
          </ParallaxMedia>

          {post.sections.map((sec) => (
            <ScrollReveal key={sec.heading} className="space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, i) => (
                <p key={i} className="text-base text-ink-soft leading-relaxed">
                  {p}
                </p>
              ))}
            </ScrollReveal>
          ))}

          {/* Next Article Footer */}
          <div className="pt-10 mt-12 border-t border-neutral-200">
            <div className="text-xs font-semibold uppercase tracking-widest text-ink-muted">
              Next Brief
            </div>
            <Link
              href={`/resources/${nextPost.slug}`}
              className="font-heading text-xl font-bold text-ink hover:text-primary-600 transition-colors mt-1 inline-flex items-center gap-2"
            >
              <span>{nextPost.title}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </div>

        {/* Sticky Sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 space-y-8 border-t lg:border-t-0 lg:border-l border-neutral-200 pt-8 lg:pt-0 lg:pl-8">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-3">
                In This Brief
              </div>
              <ul className="space-y-2.5 text-sm text-ink-soft">
                {post.sections.map((sec) => (
                  <li key={sec.heading} className="leading-snug">
                    • {sec.heading}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-neutral-200">
              <div className="text-xs font-semibold uppercase tracking-widest text-ink-muted mb-4">
                More From Knowledge Hub
              </div>
              <div className="divide-y divide-neutral-200">
                {otherPosts.map((op) => (
                  <Link
                    key={op.slug}
                    href={`/resources/${op.slug}`}
                    className="block py-3 group"
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-primary-600">
                      {op.category}
                    </div>
                    <div className="font-heading text-sm font-bold text-ink group-hover:text-primary-600 transition-colors mt-0.5 leading-snug">
                      {op.title}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
