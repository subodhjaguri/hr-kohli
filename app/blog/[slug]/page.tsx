import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Calendar, Clock, Tag } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { ARTICLES, getArticle } from '@/lib/data';

export async function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug);
  if (!a) return { title: 'Article not found' };
  return { title: a.title, description: a.excerpt };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);
  if (!article) return notFound();
  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={article.category}
        title={article.title}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Articles', href: '/blog' },
          { label: article.category },
        ]}
      />

      <section className="section pt-0">
        <div className="container-pad max-w-4xl">
          <div className="-mt-10 relative z-10 rounded-3xl overflow-hidden ring-1 ring-ink-100 shadow-lift bg-white">
            <div className="aspect-[16/9] relative">
              <img src={article.cover} alt={article.title} className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <div className="p-6 sm:p-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-500">
              <span className="font-semibold text-ink-900">{article.author}</span>
              <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {article.date}</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {article.readTime} read</span>
              <span className="inline-flex items-center gap-1.5"><Tag className="h-3.5 w-3.5" /> {article.category}</span>
            </div>
          </div>

          <article className="prose prose-lg max-w-none mt-10">
            {article.body.map((p, i) => (
              <p key={i} className="text-ink-700 text-[17px] leading-[1.8] mb-6">
                {p}
              </p>
            ))}
          </article>

          <div className="mt-12 rounded-3xl bg-gradient-to-br from-brand-800 to-brand-950 text-white p-8">
            <div className="grid sm:grid-cols-3 gap-6 items-center">
              <div className="sm:col-span-2">
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-200">Talk to us</div>
                <div className="mt-2 font-display text-2xl">Have questions about this topic? Book a consultation.</div>
              </div>
              <Link href="/appointment" className="btn-primary !bg-white !text-brand-800 hover:!bg-brand-50">
                Book Appointment <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="container-pad mt-20">
          <div className="flex items-center justify-between">
            <h3 className="heading-md">Related articles</h3>
            <Link href="/blog" className="text-sm font-semibold text-brand-700 hover:text-brand-800">All articles →</Link>
          </div>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            {related.map((a) => (
              <Link key={a.slug} href={`/blog/${a.slug}`} className="group block rounded-3xl bg-white ring-1 ring-ink-100 overflow-hidden card-hover">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={a.cover} alt={a.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <div className="text-xs font-semibold text-brand-700 uppercase tracking-wider">{a.category}</div>
                  <div className="mt-1 text-base font-semibold text-ink-900 leading-snug group-hover:text-brand-700">{a.title}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
