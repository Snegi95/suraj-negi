import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as prismic from '@prismicio/client';
import { Calendar, ArrowRight, Search, BookOpen } from 'lucide-react';
import { client } from '@/lib/prismic';
import { usePageMeta } from '@/lib/usePageMeta';

function getPlainText(field: unknown): string {
  if (typeof field === 'string') return field.trim();
  if (Array.isArray(field)) {
    return prismic.asText(field as prismic.RichTextField).trim();
  }
  return '';
}

function getPostTitle(post: prismic.PrismicDocument): string {
  const data = (post.data || {}) as Record<string, unknown>;
  const candidates = [
    data.text,
    data.title,
    data.heading,
    data.headline,
    data.blog_title,
    data.meta_title,
  ];

  for (const field of candidates) {
    const text = getPlainText(field);
    if (text) return text;
  }

  return post.uid?.replace(/-/g, ' ') || 'Untitled Post';
}

function formatDate(dateStr?: string | null): string {
  if (!dateStr) return 'Recent';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function BlogList() {
  const [posts, setPosts] = useState<prismic.PrismicDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  usePageMeta(
    'Blog | Web Development, SEO & Digital Marketing Insights - Suraj Negi',
    'Practical tips, website strategies, and digital marketing guides by Suraj Negi to help businesses grow online.',
    '/blog'
  );

  useEffect(() => {
    async function fetchPosts() {
      try {
        const data = await client.getAllByType('blog_post', {
          orderings: [
            { field: 'my.blog_post.date', direction: 'desc' },
            { field: 'document.first_publication_date', direction: 'desc' },
          ],
        });
        setPosts(data);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  const filteredPosts = posts.filter((post) => {
    const data = (post.data || {}) as Record<string, unknown>;
    const title = getPostTitle(post).toLowerCase();
    const excerpt = getPlainText(data.excerpt).toLowerCase();
    const q = query.toLowerCase().trim();
    return !q || title.includes(q) || excerpt.includes(q);
  });

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-16">
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-brand-50 via-white to-emerald-50/45 py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-brand-200/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-emerald-200/35 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-700 shadow-sm">
              <BookOpen className="h-3.5 w-3.5 text-brand-600" />
              Insights &amp; Growth Guides
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Web Development, SEO &amp; Digital Marketing Blog
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Practical tips, website strategies, and marketing guides to help your business grow online.
            </p>

            <div className="relative mt-8 max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-full border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-900 placeholder-slate-400 shadow-sm transition focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-80 animate-pulse rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm"
              />
            ))}
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="rounded-3xl border border-slate-200/80 bg-white p-12 text-center shadow-sm">
            <p className="text-lg font-semibold text-slate-900">No blog posts found</p>
            <p className="mt-1 text-sm text-slate-500">
              Try a different search keyword or publish a new article in Prismic.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => {
              const data = (post.data || {}) as Record<string, any>;
              const titleText = getPostTitle(post);
              const excerptText = getPlainText(data.excerpt);
              const displayDate = formatDate(
                data.date || data.published_date || post.first_publication_date
              );

              return (
                <article
                  key={post.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl"
                >
                  <Link
                    to={`/blog/${post.uid}`}
                    className="relative block overflow-hidden bg-slate-100"
                  >
                    {data.cover_image?.url ? (
                      <img
                        src={data.cover_image.url}
                        alt={data.cover_image.alt || titleText}
                        className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-52 w-full items-center justify-center bg-gradient-to-br from-brand-50 via-white to-emerald-50/60 font-semibold text-brand-700">
                        Article
                      </div>
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-brand-700">
                        <Calendar className="h-3.5 w-3.5 text-brand-600" />
                        <span>{displayDate}</span>
                      </span>
                    </div>

                    <h2 className="mt-3 line-clamp-2 text-xl font-bold text-slate-900 transition-colors group-hover:text-brand-600">
                      <Link to={`/blog/${post.uid}`}>{titleText}</Link>
                    </h2>

                    {excerptText && (
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
                        {excerptText}
                      </p>
                    )}

                    <div className="mt-auto pt-6">
                      <Link
                        to={`/blog/${post.uid}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-all group-hover:gap-2.5 hover:text-brand-700"
                      >
                        Read Full Article
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}