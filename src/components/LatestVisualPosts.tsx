import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as prismic from '@prismicio/client';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { client } from '@/lib/prismic';

interface PreviewPost {
  uid: string;
  title: string;
  caption: string;
  category: string;
  hashtags: string[];
  publishedDate?: string;
  imageUrl?: string;
  imageAlt: string;
}

function toText(field: unknown): string {
  if (typeof field === 'string') return field.trim();
  if (Array.isArray(field)) return prismic.asText(field as prismic.RichTextField).trim();
  return '';
}

function parseHashtags(raw: unknown): string[] {
  const text = toText(raw);
  if (!text) return [];
  return Array.from(
    new Set(
      text
        .split(/[\s,]+/)
        .map((tag) => tag.replace(/^#+/, '').trim().toLowerCase())
        .filter(Boolean)
    )
  ).slice(0, 3);
}

function withPrismicImageParams(url?: string): string | undefined {
  if (!url) return undefined;
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}auto=format,compress&w=800`;
}

function formatShortDate(dateStr?: string): string {
  if (!dateStr) return 'Recent';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function LatestVisualPosts() {
  const [posts, setPosts] = useState<PreviewPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadLatest() {
      try {
        const response = await client.getByType('social_post', {
          pageSize: 3,
          orderings: [
            { field: 'my.social_post.published_date', direction: 'desc' },
            { field: 'document.first_publication_date', direction: 'desc' },
          ],
        });

        if (mounted) {
          const mapped: PreviewPost[] = response.results.map((doc) => {
            const data = doc.data as Record<string, any>;
            return {
              uid: doc.uid || doc.id,
              title: toText(data.title) || (doc.uid || 'Post').replace(/-/g, ' '),
              caption: toText(data.caption) || toText(data.excerpt) || '',
              category: toText(data.category) || 'Insights',
              hashtags: parseHashtags(data.hashtags),
              publishedDate:
                typeof data.published_date === 'string' && data.published_date
                  ? data.published_date
                  : doc.first_publication_date || undefined,
              imageUrl: typeof data.image?.url === 'string' ? data.image.url : undefined,
              imageAlt:
                (typeof data.image?.alt === 'string' && data.image.alt.trim()) ||
                toText(data.title) ||
                'Visual post',
            };
          });
          setPosts(mapped);
        }
      } catch {
        if (mounted) setPosts([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadLatest();
    return () => {
      mounted = false;
    };
  }, []);

  if (!loading && posts.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-slate-200/80 bg-[#f8fafc] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700 ring-1 ring-brand-200/70">
              <Sparkles className="h-3.5 w-3.5" />
              Visual Feed
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Latest Visual Posts
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-slate-600 sm:text-base">
              Quick visual breakdowns, checklists, and notes on SEO, GEO, and web development.
            </p>
          </div>

          <Link
            to="/posts"
            className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand-600 transition hover:text-brand-700 sm:self-auto"
          >
            <span>View All Posts</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((n) => (
              <div
                key={n}
                className="h-[420px] animate-pulse rounded-3xl bg-white ring-1 ring-slate-200"
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => {
              const imgSrc = withPrismicImageParams(post.imageUrl);
              return (
                <Link
                  key={post.uid}
                  to={`/posts?post=${encodeURIComponent(post.uid)}`}
                  className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-xs ring-1 ring-slate-200/80 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  {imgSrc && (
                    <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
                      <img
                        src={imgSrc}
                        alt={post.imageAlt}
                        width={800}
                        height={800}
                        loading="lazy"
                        className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-brand-700 shadow-xs backdrop-blur-xs">
                        {post.category}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-4">
                    <p className="flex items-center gap-1 text-xs text-slate-500">
                      <Calendar className="h-3 w-3" />
                      {formatShortDate(post.publishedDate)}
                    </p>
                    <h3 className="mt-1.5 text-base font-bold text-slate-900 group-hover:text-brand-600">
                      {post.title}
                    </h3>
                    {post.caption && (
                      <p className="mt-1 line-clamp-2 text-sm text-slate-600">{post.caption}</p>
                    )}

                    {post.hashtags.length > 0 && (
                      <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
                        {post.hashtags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-brand-700"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}