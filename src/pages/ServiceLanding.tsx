import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircleIcon } from '@heroicons/react/24/outline';
import Seo from '../components/Seo';
import { serviceSchema, faqSchema, SERVICE_AREAS } from '../lib/seo';
import type { LandingPage } from '../data/landingPages';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function ServiceLanding({ page }: { page: LandingPage }) {
  return (
    <div className="pt-16 bg-white">
      <Seo
        title={page.metaTitle}
        description={page.metaDescription}
        path={page.path}
        image={page.image}
        jsonLd={[
          serviceSchema({
            name: page.serviceName,
            description: page.metaDescription,
            path: page.path,
            image: page.image,
          }),
          faqSchema(page.faqs),
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-primary-pink/5 to-white">
        <div className="container py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary-pink mb-6">
              {page.eyebrow}
            </p>
            <h1 className="heading-1 text-gray-900 mb-6">
              {page.h1}
              <span className="block text-primary-pink italic">{page.h1Accent}</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed mb-8">
              {page.intro[0]}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book-now" className="btn-primary">
                Get a Free Quote
              </Link>
              <Link to="/gallery" className="btn-secondary">
                See Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Image + intro detail */}
      <section className="section pt-8">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
            <motion.div {...fadeUp} className="rounded-2xl overflow-hidden shadow-soft bg-gray-50">
              <img
                src={page.image}
                alt={page.imageAlt}
                className="w-full h-full max-h-[480px] object-contain"
              />
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.15 }}>
              <p className="text-lg text-gray-600 font-light leading-relaxed mb-8">
                {page.intro[1]}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {page.features.map((feature) => (
                  <div key={feature.title} className="flex items-start gap-3">
                    <CheckCircleIcon className="h-6 w-6 text-primary-pink flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-900">{feature.title}</p>
                      <p className="text-sm text-gray-600 font-light">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="max-w-3xl mx-auto space-y-12">
            {page.sections.map((section) => (
              <motion.div key={section.heading} {...fadeUp}>
                <h2 className="heading-3 text-gray-900 mb-4">{section.heading}</h2>
                <p className="text-lg text-gray-600 font-light leading-relaxed">{section.text}</p>
              </motion.div>
            ))}
            <motion.div {...fadeUp}>
              <h2 className="heading-3 text-gray-900 mb-4">Serving Atlanta & Beyond</h2>
              <p className="text-lg text-gray-600 font-light leading-relaxed">
                In The Moment ATL proudly serves the entire metro area, including{' '}
                {SERVICE_AREAS.slice(0, 12).join(', ')}, and surrounding communities. Travel fees
                may apply outside a 30-mile radius of Atlanta.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section">
        <div className="container">
          <motion.div {...fadeUp} className="max-w-2xl mx-auto text-center mb-12">
            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary-pink mb-4">
              FAQ
            </p>
            <h2 className="heading-2 text-gray-900">Common Questions</h2>
          </motion.div>
          <div className="max-w-3xl mx-auto space-y-6">
            {page.faqs.map((faq) => (
              <motion.div key={faq.question} {...fadeUp} className="bg-white rounded-2xl p-8 shadow-soft">
                <h3 className="text-xl font-display font-bold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600 font-light leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-gray-50">
        <div className="container">
          <motion.div
            {...fadeUp}
            className="max-w-4xl mx-auto text-center bg-gradient-to-br from-primary-pink/10 to-purple-100/60 rounded-3xl px-8 py-16 md:py-20"
          >
            <h2 className="heading-2 text-gray-900 mb-4">Ready to Book Your Date?</h2>
            <p className="text-lg text-gray-600 font-light mb-8 max-w-xl mx-auto">
              Dates fill fast — tell us about your event and we'll respond within 24 hours with a
              custom quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book-now" className="btn-primary">
                Book Now
              </Link>
              <a href="tel:+14042005677" className="btn-secondary">
                Call (404) 200-5677
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
