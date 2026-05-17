import Link from 'next/link';
import { Clock, ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { ARTICLES } from '@/lib/data';

export const metadata = {
  title: 'Health Articles',
  description: 'Health articles and patient guides from the specialists at HR Kohli Memorial Hospital.',
};

export default function BlogPage() {
  const [featured, ...rest] = ARTICLES;
  const categories = Array.from(new Set(ARTICLES.map((a) => a.category)));

  return (
    <>
      <PageHero
        eyebrow="Articles"
        title={<>Practical health writing from <span className="text-accent-300">our doctors.</span></>}
        subtitle="Explainers, recovery guides and answers to questions we hear most often."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Articles' }]}
      />

      <section className="section pt-0">
        <div className="container-pad -mt-16 relative z-10">
          <Link href={`/blog/${featured.slug}`} className="group block rounded-[1.8rem] overflow-hidden bg-white ring-1 ring-ink-100 shadow-lift">
            <div className="grid lg:grid-cols-2 items-stretch">
              <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden">
                <img src={featured.cover} alt={featured.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-[11px] font-semibold text-brand-700">{featured.category}</span>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-between gap-6">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-700">Featured</div>
                  <h2 className="mt-3 font-display text-3xl lg:text-4xl font-semibold leading-tight tracking-tight text-ink-900 group-hover:text-brand-700">
                    {featured.title}
                  </h2>
                  <p className="mt-4 text-base text-ink-500 leading-relaxed">{featured.excerpt}</p>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-3 text-ink-500">
                    <span className="text-ink-900 font-semibold">{featured.author}</span>
                    <span>·</span>
                    <span>{featured.date}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {featured.readTime}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-brand-700 font-semibold">Read <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></span>
                </div>
              </div>
            </div>
          </Link>

          <div className="mt-10 flex flex-wrap gap-2">
            <button className="rounded-full bg-brand-700 px-4 py-2 text-sm font-medium text-white shadow-soft">All</button>
            {categories.map((c) => (
              <button key={c} className="rounded-full bg-ink-50 px-4 py-2 text-sm font-medium text-ink-700 hover:bg-brand-50 hover:text-brand-700">
                {c}
              </button>
            ))}
          </div>

          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((a) => (
              <Link
                key={a.slug}
                href={`/blog/${a.slug}`}
                className="group block rounded-3xl bg-white ring-1 ring-ink-100 overflow-hidden card-hover"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={a.cover} alt={a.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-brand-700">{a.category}</span>
                </div>
                <div className="p-5">
                  <div className="text-base font-semibold text-ink-900 leading-snug group-hover:text-brand-700">{a.title}</div>
                  <div className="mt-2 text-sm text-ink-500 line-clamp-2">{a.excerpt}</div>
                  <div className="mt-4 flex items-center justify-between text-xs text-ink-500">
                    <span>{a.author}</span>
                    <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {a.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
