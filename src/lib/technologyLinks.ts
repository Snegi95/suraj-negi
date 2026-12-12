// src/lib/technologyLinks.ts
import type { TechnologyDetail } from '@/lib/technologiesData';

const TECH_ROUTE_BY_NAME: Record<string, string> = {
  react: '/technologies/react',
  'react.js': '/technologies/react',
  nextjs: '/technologies/nextjs',
  'next.js': '/technologies/nextjs',
  php: '/technologies/php',
  laravel: '/technologies/laravel',
  wordpress: '/technologies/wordpress',
  nodejs: '/technologies/nodejs',
  'node.js': '/technologies/nodejs',
  mysql: '/technologies/mysql',
};

export function getTechnologyRoute(name: string): string | null {
  const normalized = name.trim().toLowerCase();
  const key = normalized as TechnologyDetail['slug'];
  if (key in TECH_ROUTE_BY_NAME) {
    return TECH_ROUTE_BY_NAME[key];
  }
  return TECH_ROUTE_BY_NAME[normalized] ?? null;
}