import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import * as prismic from '@prismicio/client';
import { PrismicRichText, JSXMapSerializer } from '@prismicio/react';
import { ArrowLeft, Calendar, User, MessageCircle } from 'lucide-react';
import { client } from '@/lib/prismic';
import { profile } from '@/lib/data';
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
    month: 'long',
    year: 'numeric',
  });
}

function getArticleRichText(data: Record<string, unknown>): prismic.RichTextField | null {
  const candidates = [data.content, data.content_field, data.body, data.rich_text];
  for (const field of candidates) {
    if (Array.isArray(field) && field.length > 0) {
      return field as prismic.RichTextField;
    }
  }
  return null;
}

const richTextComponents: JSXMapSerializer = {
  heading1: ({ children }) => (
    <h1
      style={{ fontSize: '28px', lineHeight: '1.3' }}
      className="mt-8 mb-3 font-bold text-slate-900"
    >
      {children}
    </h1>
  ),
  heading2: ({ children }) => (
    <h2
      style={{ fontSize: '24px', lineHeight: '1.35' }}
      className="mt-8 mb-3 font-bold text-slate-900"
    >
      {children}
    </h2>
  ),
  heading3: ({ children }) => (
    <h3
      style={{ fontSize: '20px', lineHeight: '1.4' }}
      className="mt-6 mb-2.5 font-semibold text-slate-900"
    >
      {children}
    </h3>
  ),
  paragraph: ({ children }) => (
    <p
      style={{ fontSize: '18px', lineHeight: '1.75' }}
      className="mb-5 text-slate-700"
    >
      {children}
    </p>
  ),
  list: ({ children }) => (
    <ul
      style={{ fontSize: '18px', lineHeight: '1.75' }}
      className="mb-6 list-disc space-y-2 pl-6 text-slate-700"
    >
      {children}
    </ul>
  ),
  oList: ({ children }) => (
    <ol
      style={{ fontSize: '18px', lineHeight: '1.75' }}
      className="mb-6 list-decimal space-y-2 pl-6 text-slate-700"
    >
      {children}
    </ol>
  ),
  listItem: ({ children }) => (
    <li style={{ fontSize: '18px', lineHeight: '1.75' }}>{children}</li>
  ),
  preformatted: ({ text }) => (
    <pre
      style={{ fontSize: '15px', lineHeight: '1.6' }}
      className="mb-6 overflow-x-auto rounded-xl bg-slate-900 p-4 text-slate-100"
    >
      <code>{text}</code>
    </pre>
  ),
  hyperlink: ({ node, children }) => (
    <a
      href={node.data.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{ fontSize: '18px' }}
      className="font-medium text-brand-600 underline hover:text-brand-700"
    >
      {children}
    </a>
  ),
};

export default function BlogPost() {
  const { uid } = useParams();
  const [post, setPost] = useState<prismic.PrismicDocument | null>(null);
  const [loading, setLoading] = useState(true);

  const metaTitle = post
    ? `${
        getPlainText(post.data.meta_title) ||
        getPlainText(post.data.title) ||
        post.uid?.replace(/-/g, ' ') ||
        'Blog Post'
      } | Suraj Negi`
    : uid
      ? `${uid.replace(/-/g, ' ')} | Suraj Negi`
      : 'Blog Post | Suraj Negi';

  const metaDescription = post
    ? getPlainText(post.data.meta_description) ||
      getPlainText(post.data.excerpt) ||
      'Read web development, SEO, and digital marketing insights by Suraj Negi.'
    : 'Read web development, SEO, and digital marketing insights by Suraj Negi.';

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
      <div className="mx-auto max-w-7xl px-6 pt-28 pb-16 lg:px-10">
        <div className="h-8 w-40 animate-pulse rounded bg-slate-200" />
        <div className="mt-6 h-12 w-2/3 animate-pulse rounded bg-slate-200" />
        <div className="mt-8 h-96 w-full animate-pulse rounded-2xl bg-slate-200" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="mx-auto max-w-5xl px-6 pt-32 pb-20 text-center lg:px-10">
        <h1 className="text-2xl font-bold text-slate-900">Blog post not found</h1>
        <p className="mt-2 text-slate-600">This article may have been moved or unpublished.</p>
        <Link
          to="/blog"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Blogs
        </Link>
      </div>
    );
  }

  const titleText =
    getPlainText(post.data.title) ||
    post.uid?.replace(/-/g, ' ') ||
    'Blog Post';
  const excerptText = getPlainText(post.data.excerpt);
  const displayDate = formatDate(post.data.published_date || post.first_publication_date);
  const articleBody = getArticleRichText(post.data as Record<string, unknown>);

  return (
    <div className="min-h-screen bg-white pt-16 pb-20">
      {/* Full-width Top Header Band with Side Spacing */}
      <div className="w-full border-b border-slate-100 bg-slate-50/80 py-10">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-brand-600" />
              {displayDate}
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4 text-brand-600" />
              {profile.name}
            </span>
          </div>

          <h1 className="mt-3 max-w-4xl text-2xl font-extrabold leading-snug capitalize text-slate-900 sm:text-3xl lg:text-4xl">
            {titleText}
          </h1>

          {excerptText && (
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
              {excerptText}
            </p>
          )}
        </div>
      </div>

      {/* Wide Content Container with Side Spacing */}
      <article className="mx-auto max-w-7xl px-6 pt-10 sm:px-8 lg:px-12">
        {post.data.cover_image?.url && (
          <div className="mb-10 overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
            <img
              src={post.data.cover_image.url}
              alt={post.data.cover_image.alt || titleText}
              className="max-h-[480px] w-full object-cover"
            />
          </div>
        )}

        <div className="max-w-5xl">
          {articleBody ? (
            <PrismicRichText field={articleBody} components={richTextComponents} />
          ) : (
            <p className="text-base text-slate-600">No content added for this post yet.</p>
          )}
        </div>

        {/* Full-Width Style CTA Banner */}
        <div className="mt-14 flex flex-col justify-between gap-6 rounded-2xl bg-slate-900 px-8 py-8 text-white shadow-lg sm:flex-row sm:items-center">
          <div>
            <h3 className="text-xl font-bold text-white">
              Want help with your website or marketing?
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Book a free strategy call to discuss your business goals.
            </p>
          </div>
          <Link
            to="/#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
          >
            <MessageCircle className="h-4 w-4 text-brand-600" />
            Get Free Consultation
          </Link>
        </div>
      </article>
    </div>
  );
}
