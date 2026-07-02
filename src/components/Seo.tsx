import { Helmet } from 'react-helmet-async';
import { SITE } from '../lib/seo';

interface SeoProps {
  title: string;
  description: string;
  /** Path starting with "/", e.g. "/services" — used for the canonical URL. */
  path: string;
  /** Absolute or site-relative image for social share cards. */
  image?: string;
  /** JSON-LD structured data objects to embed on this page. */
  jsonLd?: object[];
}

export default function Seo({ title, description, path, image, jsonLd }: SeoProps) {
  const canonical = `${SITE.url}${path === '/' ? '' : path}`;
  const ogImage = image
    ? image.startsWith('http')
      ? image
      : `${SITE.url}${image}`
    : SITE.defaultImage;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {jsonLd?.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
