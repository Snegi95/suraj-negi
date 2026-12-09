import * as prismic from '@prismicio/client';

const repoName = import.meta.env.VITE_PRISMIC_REPO;

export const client = prismic.createClient(repoName);