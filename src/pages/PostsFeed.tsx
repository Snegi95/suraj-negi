import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import * as prismic from '@prismicio/client';
import {
  Hash,
  Copy,
  Check,
  Maximize2,
  X,
  Calendar,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { client } from '@/lib/prismic';
import { profile } from '@/lib/data';
import { usePageMeta } from '@/lib/usePageMeta';
import JsonLd from '@/components/JsonLd';
import { buildPostsFeedGraph } from '@/lib/schema/builders';

interface SocialPostItem {
  uid: string;
  title: string;
  caption: string;
  hashtags: string[];
  category: string;
  publishedDate?: string;
  imageUrl?: string;
  imageAlt: string;
  ctaLabel?: string;
  ctaUrl?: string;
}

const SITE_ORIGIN = 'https://suraj-negi.vercel.app'; // apne actual domain se match rakhein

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
  );
}

function withPrismicImageParams(url?: string): string | undefined {
  if (!url) return undefined;
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}auto=format,compress&w=1080`;
}

function formatShortDate(dateStr?: string): string {
  if (!dateStr) return 'Recent';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function mapDocToPost(doc: prismic.PrismicDocument): SocialPostItem {
  const data = doc.data as Record<string, any>;
  const imageUrl = typeof data.image?.url === 'string' ? data.image.url : undefined;
  const ctaLink = data.cta_url;
  const ctaUrl =
    typeof ctaLink === 'string'
      ? ctaLink
      : typeof ctaLink?.url === 'string'
        ? ctaLink.url
        : undefined;

  return {
    uid: doc.uid || doc.id,
    title: toText(data.title) || (doc.uid || 'Post').replace(/-/g, ' '),
    caption: toText(data.caption) || toText(data.excerpt) || '',
    hashtags: parseHashtags(data.hashtags),
    category: toText(data.category) || 'Insights',
    publishedDate:
      typeof data.published_date === 'string' && data.published_date
        ? data.published_date
        : doc.first_publication_date || undefined,
    imageUrl,
    imageAlt:
      (typeof data.image?.alt === 'string' && data.image.alt.trim()) ||
      toText(data.title) ||
      'Suraj Negi visual post',
    ctaLabel: toText(data.cta_label) || (ctaUrl ? 'Learn more' : undefined),
    ctaUrl,
  };
}

export default function PostsFeed() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activePostUid = searchParams.get('post');

  const [posts, setPosts] = useState<SocialPostItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [copiedUid, setCopiedUid] = useState<string | null>(null);

  const metaTitle = selectedTag
    ? `#${selectedTag} Visual Posts | Suraj Negi`
    : 'Visual Posts & Infographics Feed | Suraj Negi';
  const metaDescription =
    'Explore SEO, GEO, web development, and marketing visual cards, carousels, and hashtag notes by Suraj Negi.';

  usePageMeta(metaTitle, metaDescription, '/posts');

  useEffect(() => {
    window.scrollTo(0, 0);
    let mounted = true;

    async function loadPosts() {
      try {
        const docs = await client.getAllByType('social_post', {
          orderings: [
            { field: 'my.social_post.published_date', direction: 'desc' },
            { field: 'document.first_publication_date', direction: 'desc' },
          ],
        });
        if (mounted) {
          setPosts(docs.map(mapDocToPost));
        }
      } catch {
        if (mounted) setPosts([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadPosts();
    return () => {
      mounted = false;
    };
  }, []);

  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    posts.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const catMatch = selectedCategory === 'All' || post.category === selectedCategory;
      const tagMatch = !selectedTag || post.hashtags.includes(selectedTag);
      return catMatch && tagMatch;
    });
  }, [posts, selectedCategory, selectedTag]);

  const activeModalPost = useMemo(
    () => posts.find((p) => p.uid === activePostUid) || null,
    [posts, activePostUid]
  );

  const schemaGraph = useMemo(
    () =>
      buildPostsFeedGraph({
        title: metaTitle,
        description: metaDescription,
        path: '/posts',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Posts', path: '/posts' },
        ],
        posts: filteredPosts.map((p) => ({
          id: p.uid,
          title: p.title,
          caption: p.caption,
          imageUrl: withPrismicImageParams(p.imageUrl),
          datePublished: p.publishedDate,
          url: `${SITE_ORIGIN}/posts?post=${encodeURIComponent(p.uid)}`,
        })),
      }),
    [filteredPosts, metaDescription, metaTitle]
  );

  async function handleCopyShare(post: SocialPostItem) {
    const shareUrl = `${SITE_ORIGIN}/posts?post=${encodeURIComponent(post.uid)}`;
    const tagLine = post.hashtags.map((t) => `#${t}`).join(' ');
    const payload = `${post.title}\n\n${post.caption}\n\n${tagLine}\n${shareUrl}`.trim();

    try {
      await navigator.clipboard.writeText(payload);
      setCopiedUid(post.uid);
      window.setTimeout(() => setCopiedUid(null), 2000);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-20 pb-24">
      <JsonLd id="posts-feed-jsonld" graph={schemaGraph} />

      {/* Header */}
      <section className="border-b border-slate-200/80 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700 ring-1 ring-brand-200/70">
                <Sparkles className="h-3.5 w-3.5" />
                Visual Feed
              </span>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Posts, Infographics &amp; Notes
              </h1>
              <p className="mt-2 max-w-2xl text-slate-600">
                Quick visual breakdowns on SEO, GEO, web engineering, and growth—filterable by topic
                and hashtags.
              </p>
            </div>

            {selectedTag && (
              <button
                type="button"
                onClick={() => setSelectedTag(null)}
                className="inline-flex items-center gap-1.5 self-start rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
              >
                <Hash className="h-3.5 w-3.5" />
                {selectedTag}
                <X className="ml-1 h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div className="mt-7 flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    active
                      ? 'bg-brand-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cards Grid */}
      <main className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className="h-[480px] animate-pulse rounded-3xl bg-white ring-1 ring-slate-200"
              />
            ))}
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center ring-1 ring-slate-200">
            <h2 className="text-lg font-bold text-slate-900">No matching posts yet</h2>
            <p className="mt-1 text-sm text-slate-600">
              Publish a <code className="rounded bg-slate-100 px-1.5 py-0.5">social_post</code>{' '}
              document in Prismic or clear active filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => {
              const isExpanded = !!expandedIds[post.uid];
              const isLong = post.caption.length > 150;
              const displayCaption =
                isExpanded || !isLong ? post.caption : `${post.caption.slice(0, 150).trim()}…`;
              const imgSrc = withPrismicImageParams(post.imageUrl);

              return (
                <article
                  key={post.uid}
                  id={`post-${post.uid}`}
                  className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-xs ring-1 ring-slate-200/80 transition hover:shadow-md"
                >
                  {/* Card Header */}
                  <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                        SN
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{profile.name}</p>
                        <p className="flex items-center gap-1 text-xs text-slate-500">
                          <Calendar className="h-3 w-3" />
                          {formatShortDate(post.publishedDate)}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
                      {post.category}
                    </span>
                  </div>

                  {/* Image Frame */}
                  {imgSrc && (
                    <button
                      type="button"
                      onClick={() => setSearchParams({ post: post.uid })}
                      className="group relative aspect-square w-full overflow-hidden bg-slate-100 text-left"
                    >
                      <img
                        src={imgSrc}
                        alt={post.imageAlt}
                        width={1080}
                        height={1080}
                        loading="lazy"
                        className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.02]"
                      />
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-slate-900/75 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-xs">
                        <Maximize2 className="h-3 w-3" />
                        View
                      </span>
                    </button>
                  )}

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-4">
                    <h2 className="text-base font-bold text-slate-900">{post.title}</h2>

                    {post.caption && (
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {displayCaption}{' '}
                        {isLong && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedIds((prev) => ({ ...prev, [post.uid]: !isExpanded }))
                            }
                            className="font-semibold text-brand-600 hover:underline"
                          >
                            {isExpanded ? 'Less' : 'More'}
                          </button>
                        )}
                      </p>
                    )}

                    {/* Hashtags */}
                    {post.hashtags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {post.hashtags.map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() =>
                              setSelectedTag((prev) => (prev === tag ? null : tag))
                            }
                            className={`rounded-md px-2 py-0.5 text-xs font-medium transition ${
                              selectedTag === tag
                                ? 'bg-brand-600 text-white'
                                : 'bg-slate-100 text-brand-700 hover:bg-brand-50'
                            }`}
                          >
                            #{tag}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Footer Actions */}
                    <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5 mt-4">
                      <button
                        type="button"
                        onClick={() => handleCopyShare(post)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-200"
                      >
                        {copiedUid === post.uid ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Post
                          </>
                        )}
                      </button>

                      {post.ctaUrl && (
                        <Link
                          to={post.ctaUrl}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:underline"
                        >
                          {post.ctaLabel || 'Open'}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Lightbox Modal */}
      {activeModalPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          onClick={() => setSearchParams({})}
        >
          <div
            className="grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-slate-950 flex items-center justify-center">
              {activeModalPost.imageUrl && (
                <img
                  src={withPrismicImageParams(activeModalPost.imageUrl)}
                  alt={activeModalPost.imageAlt}
                  className="max-h-[75vh] w-full object-contain"
                />
              )}
            </div>
            <div className="flex flex-col p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
                    {activeModalPost.category}
                  </span>
                  <h2 className="mt-2 text-xl font-bold text-slate-900">
                    {activeModalPost.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSearchParams({})}
                  className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100"
                  aria-label="Close preview"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {activeModalPost.caption}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {activeModalPost.hashtags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-brand-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex items-center justify-between pt-6">
                <button
                  type="button"
                  onClick={() => handleCopyShare(activeModalPost)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
                >
                  {copiedUid === activeModalPost.uid ? 'Copied' : 'Copy Share Link & Text'}
                </button>
                <Link
                  to="/contact"
                  className="text-xs font-semibold text-brand-700 hover:underline"
                >
                  Work with us →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}