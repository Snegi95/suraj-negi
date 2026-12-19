import * as prismic from '@prismicio/client';

const repoName = import.meta.env.VITE_PRISMIC_REPO;

if (!repoName) {
  console.warn('VITE_PRISMIC_REPO is not set');
}

export const client = prismic.createClient(repoName || '', {
  accessToken: import.meta.env.VITE_PRISMIC_ACCESS_TOKEN,
});