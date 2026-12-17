export const SITE_URL = 'https://suraj-negi.vercel.app';

export const SCHEMA_IDS = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  person: `${SITE_URL}/#person`,
};

export const baseOrganizationSchema = {
  '@type': 'Organization',
  '@id': SCHEMA_IDS.organization,
  name: 'Suraj Negi',
  url: SITE_URL,
  email: 'surajnegi375@gmail.com',
  telephone: '+91-8851936927',
  sameAs: ['linkedin.com/in/suraj-negi-digital-marketer/'], // Apna exact LinkedIn URL yahan dalein
};

export const baseWebSiteSchema = {
  '@type': 'WebSite',
  '@id': SCHEMA_IDS.website,
  url: SITE_URL,
  name: 'Suraj Negi | Web Development & Digital Marketing',
  publisher: { '@id': SCHEMA_IDS.organization },
};

export const basePersonSchema = {
  '@type': 'Person',
  '@id': SCHEMA_IDS.person,
  name: 'Suraj Negi',
  url: `${SITE_URL}/about`,
  jobTitle: 'Web Developer & Digital Marketing Professional',
  worksFor: { '@id': SCHEMA_IDS.organization },
};