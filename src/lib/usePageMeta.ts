import { useEffect } from 'react';

const DEFAULT_SITE_URL = (import.meta.env?.VITE_SITE_URL || 'https://suraj-negi.vercel.app').replace(
  /\/+$/,
  ''
);

function setMetaByName(name: string, content: string) {
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setMetaByProperty(property: string, content: string) {
  let tag = document.querySelector(`meta[property="${property}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('property', property);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function usePageMeta(title: string, description: string, path?: string) {
  useEffect(() => {
    if (title) {
      document.title = title;
      setMetaByProperty('og:title', title);
      setMetaByName('twitter:title', title);
    }

    if (description) {
      setMetaByName('description', description);
      setMetaByProperty('og:description', description);
      setMetaByName('twitter:description', description);
    }

    if (path && typeof window !== 'undefined') {
      const origin =
        window.location.origin && !window.location.origin.includes('localhost')
          ? window.location.origin
          : DEFAULT_SITE_URL;
      const canonicalHref = path.startsWith('http')
        ? path
        : `${origin}${path.startsWith('/') ? path : `/${path}`}`;

      let canonicalTag = document.querySelector('link[rel="canonical"]');
      if (!canonicalTag) {
        canonicalTag = document.createElement('link');
        canonicalTag.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalTag);
      }
      canonicalTag.setAttribute('href', canonicalHref);
      setMetaByProperty('og:url', canonicalHref);
      setMetaByName('twitter:url', canonicalHref);
    }
  }, [title, description, path]);
}