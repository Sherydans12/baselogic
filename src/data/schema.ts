import { contact } from './contact';
import { site } from './site';
import { buildCanonical, type SeoEntry, type SocialImage } from './seo';

type Faq = {
  question: string;
  answer: string;
};

type Breadcrumb = {
  label: string;
  href?: string;
};

type Schema = Record<string, unknown>;

const canonicalHome = buildCanonical('/');
const organizationId = `${canonicalHome}#organization`;
const websiteId = `${canonicalHome}#website`;
const areaServed = { '@type': 'Country', name: 'Chile' };

export const organizationSchema = (): Schema => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': organizationId,
  name: site.name,
  legalName: site.legalEntity,
  url: canonicalHome,
  email: contact.email,
  logo: new URL('/images/brand/baselogic-organization.png', site.url).href,
  areaServed,
  description: site.description,
});

export const websiteSchema = (): Schema => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': websiteId,
  name: site.name,
  url: canonicalHome,
  inLanguage: 'es-CL',
  publisher: { '@id': organizationId },
});

export const breadcrumbSchema = (items: Breadcrumb[]): Schema => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.label,
    item: item.href ? buildCanonical(item.href) : undefined,
  })),
});

export const faqSchema = (faqs: Faq[]): Schema => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
});

export const serviceSchema = (service: { detailTitle?: string; title: string; summary: string }, seoEntry: SeoEntry): Schema => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service.detailTitle ?? service.title,
  '@id': `${buildCanonical(seoEntry.path)}#service`,
  url: buildCanonical(seoEntry.path),
  areaServed,
  description: seoEntry.description,
  provider: { '@id': organizationId },
});

export const softwareApplicationSchema = (
  product: { name: string; summary: string; audience?: string },
  seoEntry: SeoEntry,
): Schema => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': `${buildCanonical(seoEntry.path)}#software`,
  name: product.name,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: buildCanonical(seoEntry.path),
  description: seoEntry.description || product.summary,
  publisher: { '@id': organizationId },
  audience: product.audience
    ? {
        '@type': 'Audience',
        audienceType: product.audience,
      }
    : undefined,
});

export function pageSchema(
  canonical: string,
  title: string,
  description: string,
  image: SocialImage,
  schema?: Schema | Schema[],
): Schema[] {
  const entities = Array.isArray(schema) ? schema : schema ? [schema] : [];
  const breadcrumbs = entities.find((entity) => entity['@type'] === 'BreadcrumbList');
  const faq = entities.find((entity) => entity['@type'] === 'FAQPage');
  const mainEntity = entities.find((entity) => entity['@id']);
  const pageType = faq?.['@type'] ?? (canonical.endsWith('/contacto') ? 'ContactPage' : 'WebPage');
  const page: Schema = {
    '@context': 'https://schema.org',
    '@type': pageType,
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: title,
    description,
    inLanguage: 'es-CL',
    isPartOf: { '@id': websiteId },
    about: { '@id': organizationId },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: new URL(image.src, site.url).href,
      width: image.width,
      height: image.height,
      caption: image.alt,
    },
    breadcrumb: breadcrumbs ? { '@id': `${canonical}#breadcrumb` } : undefined,
    mainEntity: faq?.mainEntity ?? (mainEntity ? { '@id': mainEntity['@id'] } : undefined),
  };
  const contextualEntities = entities
    .filter((entity) => entity !== faq)
    .map((entity) => entity === breadcrumbs ? { ...entity, '@id': `${canonical}#breadcrumb` } : entity);
  return [organizationSchema(), websiteSchema(), page, ...contextualEntities];
}
