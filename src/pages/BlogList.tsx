import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as prismic from '@prismicio/client';
import { Calendar, ArrowRight, Search, BookOpen } from 'lucide-react';
import { client } from '@/lib/prismic';
import { usePageMeta } from '@/lib/usePageMeta';

function getPlainText(field: unknown): string {
  if (typeof field === 'string') return field;
  if (Array.isArray(field)) {
    return prismic.asText(field as prismic.RichTextField);
  }
  return '';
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
            { field: 'my.blog_post.published_date', direction: 'desc' },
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
    const title = getPlainText(post.data.title).toLowerCase();
    const excerpt = getPlainText(post.data.excerpt).toLowerCase();
    const q = query.toLowerCase().trim();
    return !q || title.includes(q) || excerpt.includes(q);
  });

  return (
    <div className="min-h-screen bg-slate-50 pt-16">
      {/* Top Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-brand-900 to-brand-700 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-100 backdrop-blur">
              <BookOpen className="h-3.5 w-3.5" />
              Insights &amp; Growth Guides
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Web Development, SEO &amp; Digital Marketing Blog
            </h1>
            <p className="mt-4 text-lg text-slate-200">
              Practical tips, website strategies, and marketing guides to help your business grow online.
            </p>

            {/* Search Bar */}
            <div className="relative mt-8 max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-full border border-white/15 bg-white/10 py-3 pl-12 pr-4 text-sm text-white placeholder-slate-300 backdrop-blur focus:border-white focus:bg-white/15 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-80 animate-pulse rounded-2xl bg-white p-5 shadow-sm" />
            ))}
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <p className="text-lg font-semibold text-slate-800">No blog posts found</p>
            <p className="mt-1 text-sm text-slate-500">
              Try a different search keyword or publish a new article in Prismic.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => {
              const titleText =
                getPlainText(post.data.title) ||
                post.uid?.replace(/-/g, ' ') ||
                'Untitled Post';
              const excerptText = getPlainText(post.data.excerpt);
              const displayDate = formatDate(
                post.data.published_date || post.first_publication_date
              );

              return (
                <article
                  key={post.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <Link to={`/blog/${post.uid}`} className="relative block overflow-hidden bg-slate-100">
                    {post.data.cover_image?.url ? (
                      <img
                        src={post.data.cover_image.url}
                        alt={post.data.cover_image.alt || titleText}
                        className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-52 w-full items-center justify-center bg-gradient-to-br from-brand-50 to-slate-100 text-brand-600 font-semibold">
                        Article
                      </div>
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <Calendar className="h-3.5 w-3.5 text-brand-600" />
                      <span>{displayDate}</span>
                    </div>

                    <h2 className="mt-3 line-clamp-2 text-xl font-bold capitalize text-slate-900 transition-colors group-hover:text-brand-600">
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
