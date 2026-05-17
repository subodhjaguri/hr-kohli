import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import SectionHeading from '../SectionHeading';
import { ARTICLES } from '@/lib/data';

export default function BlogPreview() {
  const items = ARTICLES.slice(0, 3);
  return (
    <section className="section">
      <div className="container-pad">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Health Articles"
            title={<>From our doctors, for <span className="gradient-text">you.</span></>}
            subtitle="Practical, easy-to-read articles from our specialists on common conditions, treatments and recovery."
          />
          <Link href="/blog" className="btn-ghost">All articles <ArrowRight className="h-4 w-4" /></Link>
        </div>

        <div className="mt-9 sm:mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {items.map((a) => (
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
  );
}
