import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import * as prismic from '@prismicio/client';
import { PrismicRichText, JSXMapSerializer } from '@prismicio/react';
import { ArrowLeft, Calendar, User, MessageCircle } from 'lucide-react';
import { client } from '@/lib/prismic';
import { profile } from '@/lib/data';
import { usePageMeta } from '@/lib/usePageMeta';
import JsonLd from '@/components/JsonLd';
import { buildBlogPostGraph } from '@/lib/schema/builders';

function getPlainText(field: unknown): string {
  if (typeof field === 'string') return field.trim();
  if (Array.isArray(field)) {
    return prismic.asText(field as prismic.RichTextField).trim();
  }
  return '';
}

function getPostTitle(post: prismic.PrismicDocument | null, uid?: string): string {
  if (post) {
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
    if (post.uid) return post.uid.replace(/-/g, ' ');
  }
  return uid ? uid.replace(/-/g, ' ') : 'Blog Post';
}

function clampMetaDescription(text: string, maxLen = 152): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) {
    return 'Read web development, SEO, and digital marketing insights by Suraj Negi for growing businesses.';
  }
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 90 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

function formatDate(dateStr?: string | null): string {
  if (!dateStr) return 'Recent';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function getArticleRichText(data: Record<string, unknown>): prismic.RichTextField | null {
  const candidates = [data.content_field, data.content, data.body, data.rich_text];
  for (const field of candidates) {
    if (Array.isArray(field) && field.length > 0) {
      return field as prismic.RichTextField;
    }
  }
  return null;
}

const richTextComponents: JSXMapSerializer = {
  heading1: ({ children }) => (
    <h1 className="mt-8 mb-3 text-2xl font-bold tracking-tight text-slate-900">
      {children}
    </h1>
  ),
  heading2: ({ children }) => (
    <h2 className="mt-7 mb-2.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
      {children}
    </h2>
  ),
  heading3: ({ children }) => (
    <h3 className="mt-6 mb-2 text-lg font-semibold text-slate-900">
      {children}
    </h3>
  ),
  paragraph: ({ children }) => (
    <p className="mb-4 text-base leading-7 text-slate-700">
      {children}
    </p>
  ),
  list: ({ children }) => (
    <ul className="mb-5 list-disc space-y-1.5 pl-6 text-base leading-7 text-slate-700">
      {children}
    </ul>
  ),
  oList: ({ children }) => (
    <ol className="mb-5 list-decimal space-y-1.5 pl-6 text-base leading-7 text-slate-700">
      {children}
    </ol>
  ),
  listItem: ({ children }) => (
    <li className="text-base leading-7">{children}</li>
  ),
  preformatted: ({ text }) => (
    <pre className="mb-6 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900 p-4 text-sm leading-6 text-slate-100 shadow-xs">
      <code>{text}</code>
    </pre>
  ),
  hyperlink: ({ node, children }) => (
    <a
      href={node.data.url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-base font-medium text-brand-600 underline decoration-brand-300 underline-offset-4 transition hover:text-brand-700 hover:decoration-brand-600"
    >
      {children}
    </a>
  ),
};

export default function BlogPost() {
  const { uid } = useParams();
  const [post, setPost] = useState<prismic.PrismicDocument | null>(null);
  const [loading, setLoading] = useState(true);

  const postData = (post?.data || {}) as Record<string, any>;
  const resolvedTitle = getPostTitle(post, uid);
  const metaTitle = `${getPlainText(postData.meta_title) || resolvedTitle} | Suraj Negi`;

  const rawDescription = post
    ? getPlainText(postData.meta_description) || getPlainText(postData.excerpt)
    : '';
  const metaDescription = clampMetaDescription(rawDescription);

  const canonicalPath = post?.uid ? `/blog/${post.uid}` : uid ? `/blog/${uid}` : '/blog';

  usePageMeta(metaTitle, metaDescription, canonicalPath);

  useEffect(() => {
    window.scrollTo(0, 0);
    async function fetchPost() {
      if (!uid) {
        setLoading(false);
        return;
      }
      try {
        const data = await client.getByUID('blog_post', uid);
        setPost(data);
      } catch {
        setPost(null);
      } finally {
        setLoading(false);
      }
    }
    fetchPost();
  }, [uid]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] pt-28 pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="h-8 w-40 animate-pulse rounded-lg bg-slate-200" />
          <div className="mt-6 h-12 w-2/3 animate-pulse rounded-xl bg-slate-200" />
          <div className="mt-8 h-96 w-full animate-pulse rounded-3xl bg-slate-200" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-brand-50/40 via-white to-slate-50 pt-32 pb-20 text-center">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <span className="inline-flex items-center rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-600 ring-1 ring-brand-200/70">
            Article Unavailable
          </span>
          <h1 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">Blog post not found</h1>
          <p className="mt-2 text-slate-600">This article may have been moved or unpublished.</p>
          <Link
            to="/blog"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Blogs
          </Link>
        </div>
      </div>
    );
  }

  const titleText = resolvedTitle;
  const excerptText = getPlainText(postData.excerpt);
  const displayDate = formatDate(
    postData.date || postData.published_date || post.first_publication_date
  );
  const articleBody = getArticleRichText(postData);
  const coverImageUrl =
    typeof postData.cover_image?.url === 'string' ? postData.cover_image.url : undefined;
  const publishedIso =
    typeof (postData.date || postData.published_date) === 'string' &&
    (postData.date || postData.published_date)
      ? (postData.date || postData.published_date)
      : post.first_publication_date || undefined;
  const modifiedIso = post.last_publication_date || publishedIso;

  const blogSchemaGraph = buildBlogPostGraph({
    title: titleText,
    description: metaDescription,
    path: canonicalPath,
    datePublished: publishedIso,
    dateModified: modifiedIso,
    image: coverImageUrl,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: titleText, path: canonicalPath },
    ],
  });

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-16 pb-20">
      <JsonLd graph={blogSchemaGraph} />

      <div className="w-full border-b border-slate-200/80 bg-gradient-to-br from-brand-50/80 via-white to-emerald-50/40 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-brand-200/70 bg-white px-3.5 py-1.5 text-sm font-semibold text-brand-700 shadow-2xs transition hover:border-brand-300 hover:bg-brand-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-medium text-slate-700 ring-1 ring-slate-200/80">
              <Calendar className="h-4 w-4 text-brand-600" />
              {displayDate}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50/80 px-3 py-1 font-medium text-emerald-800 ring-1 ring-emerald-200/70">
              <User className="h-4 w-4 text-emerald-600" />
              {profile.name}
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl text-2xl font-extrabold leading-snug text-slate-900 sm:text-3xl lg:text-4xl">
            {titleText}
          </h1>

          {excerptText && (
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
              {excerptText}
            </p>
          )}
        </div>
      </div>

      <article className="mx-auto max-w-7xl px-6 pt-10 sm:px-8 lg:px-12">
        {postData.cover_image?.url && (
          <div className="mb-10 overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2 shadow-sm">
            <img
              src={postData.cover_image.url}
              alt={postData.cover_image.alt || titleText}
              className="max-h-[480px] w-full rounded-2xl object-cover"
            />
          </div>
        )}

        <div className="rounded-3xl bg-white p-6 shadow-xs ring-1 ring-slate-200/80 sm:p-10">
          <div className="max-w-5xl">
            {articleBody ? (
              <PrismicRichText field={articleBody} components={richTextComponents} />
            ) : (
              <p className="text-base text-slate-600">No content added for this post yet.</p>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-6 rounded-3xl border border-slate-200/90 bg-white px-8 py-8 shadow-xs sm:flex-row sm:items-center">
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              Want help with your website or marketing?
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Book a free strategy call to discuss your business goals.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <MessageCircle className="h-4 w-4 text-emerald-400" />
            Get Free Consultation
          </Link>
        </div>
      </article>
    </div>
  );
}