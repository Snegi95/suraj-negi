import { useEffect } from 'react';

interface JsonLdProps {
  graph: Record<string, unknown>[];
  id?: string;
}

export default function JsonLd({ graph, id = 'site-jsonld' }: JsonLdProps) {
  useEffect(() => {
    const existing = document.getElementById(id);
    if (existing) {
      existing.remove();
    }

    const script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });

    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, [graph, id]);

  return null;
}
