// Central SEO configuration — update here and every page, schema, and meta tag follows.

export const SITE = {
  name: 'In The Moment ATL',
  legalName: 'In The Moment Photo Booth Rental',
  url: 'https://www.inmomentphoto.com',
  phone: '+14042005677',
  phoneDisplay: '(404) 200-5677',
  email: 'qmekaila@gmail.com',
  logo: 'https://www.inmomentphoto.com/images/logo.png',
  defaultImage: 'https://www.inmomentphoto.com/images/og-image.jpg',
  description:
    'Luxury photo booth rentals in Atlanta, GA. 360 video booths, selfie booths, and event rentals for weddings, corporate events, birthdays, and more. Delivery, setup, and an on-site attendant included.',
  social: [
    'https://www.instagram.com/inmomentatl/',
    'https://www.tiktok.com/@inmomentphotoatl',
    'https://www.facebook.com/people/In-the-Moment-360-Photo-Booth-Atl404/100094779220484/',
  ],
} as const;

export const SERVICE_AREAS = [
  'Atlanta',
  'Buckhead',
  'Midtown Atlanta',
  'Downtown Atlanta',
  'Sandy Springs',
  'Brookhaven',
  'Decatur',
  'Conyers',
  'Lithonia',
  'Stonecrest',
  'Covington',
  'McDonough',
  'Stockbridge',
  'Jonesboro',
  'Morrow',
  'College Park',
  'East Point',
  'Smyrna',
  'Marietta',
  'Roswell',
  'Alpharetta',
  'Duluth',
  'Lawrenceville',
  'Snellville',
  'Tucker',
  'Peachtree City',
  'Fayetteville',
  'Douglasville',
  'Kennesaw',
  'Acworth',
] as const;

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE.url}/#business`,
  name: SITE.name,
  alternateName: SITE.legalName,
  description: SITE.description,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  logo: SITE.logo,
  image: SITE.defaultImage,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Atlanta',
    addressRegion: 'GA',
    addressCountry: 'US',
  },
  areaServed: SERVICE_AREAS.map((city) => ({
    '@type': 'City',
    name: `${city}, GA`,
  })),
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '09:00',
      closes: '23:59',
    },
  ],
  sameAs: SITE.social,
};

export function serviceSchema(opts: {
  name: string;
  description: string;
  path: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: opts.name,
    description: opts.description,
    url: `${SITE.url}${opts.path}`,
    ...(opts.image ? { image: `${SITE.url}${opts.image}` } : {}),
    provider: { '@id': `${SITE.url}/#business` },
    areaServed: { '@type': 'City', name: 'Atlanta, GA' },
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}
