import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircleIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import Seo from '../components/Seo';

const photoBooths = [
  {
    title: '360° Video Booth',
    description: 'Capture every angle with our immersive 360-degree video booth. Perfect for creating viral social media content and unique event memories.',
    image: '/images/services/360-booth.webp',
    href: '/360-photo-booth-rental-atlanta',
  },
  {
    title: 'Selfie Photo Booth',
    description: 'Classic photo booth experience with a modern twist. High-quality prints and digital copies for all your guests.',
    image: '/images/services/selfie-booth.webp',
    href: '/selfie-photo-booth-rental-atlanta',
  },
  {
    title: 'Deluxe Selfie Booth',
    description: 'Take your photo booth experience to the next level with our premium deluxe package. Includes enhanced props, custom backdrops, and professional lighting.',
    image: '/images/services/deluxe selfie booth.webp',
    href: '/dslr-photo-booth-rental-atlanta',
  }
];

const includedItems = [
  {
    title: "On-Site Experience Director",
    description: "Professional guidance throughout your event"
  },
  {
    title: "Unlimited HD Videos",
    description: "Capture every moment in stunning quality"
  },
  {
    title: "Custom Logo Branding",
    description: "Personalize your experience with your brand"
  },
  {
    title: "Trendy Props",
    description: "Fun accessories to enhance the experience"
  },
  {
    title: "LED Lighting",
    description: "Professional lighting for perfect captures"
  },
  {
    title: "Hi-Res iPad Capturing",
    description: "Crystal clear images every time"
  },
  {
    title: "Online Gallery Access",
    description: "Share and download all your memories"
  },
  {
    title: "Sharing Station",
    description: "Instant social media sharing capabilities"
  },
  {
    title: "Red Carpet & Stanchions",
    description: "Add luxury to your event entrance"
  },
  {
    title: "Venue as Backdrop",
    description: "No green screen needed - use your space"
  },
  {
    title: "Delivery & Setup",
    description: "Full service from start to finish"
  }
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function Services() {
  return (
    <div className="pt-16 bg-white">
      <Seo
        title="Photo Booth Rentals & Event Services Atlanta | In The Moment ATL"
        description="Explore our Atlanta photo booth rentals: 360 video booth, selfie booth & deluxe DSLR booth, plus throne chairs, balloon art & marquee letters. All-inclusive service."
        path="/services"
      />
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary-pink/5 to-white">
        <div className="container py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary-pink mb-6">
              Our Services
            </p>
            <h1 className="heading-1 text-gray-900 mb-6">Atlanta Photo Booths</h1>
            <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
              Choose the perfect photo booth rental for your event — from our immersive 360 booth
              to our classic and deluxe selfie booths.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Photo Booths Section */}
      <section className="section pt-0">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {photoBooths.map((booth, index) => (
              <motion.div
                key={booth.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-80 bg-gray-50 flex items-center justify-center">
                  <img
                    src={booth.image}
                    alt={`Atlanta ${booth.title} photobooth rental`}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-8 border-t border-gray-100">
                  <h3 className="text-2xl font-display font-bold text-gray-900 mb-3">{booth.title}</h3>
                  <p className="text-gray-600 font-light leading-relaxed mb-4">{booth.description}</p>
                  <Link
                    to={booth.href}
                    className="inline-flex items-center text-primary-pink font-semibold hover:underline"
                  >
                    Learn More
                    <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Rentals Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div {...fadeUp}>
              <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary-pink mb-4">
                Beyond the Booth
              </p>
              <h2 className="heading-2 text-gray-900 mb-6">Atlanta Event Rentals</h2>
              <p className="text-lg text-gray-600 font-light leading-relaxed mb-8">
                Complete your event setup with our premium rental items. From marquee letters to
                throne chairs and balloon art, we have everything to make your Atlanta event special.
              </p>
              <Link to="/book-now" className="btn-primary">
                Get a Quote
              </Link>
            </motion.div>
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-soft"
            >
              <img
                src="/images/services/event-rentals.webp"
                alt="Atlanta event rentals showcase"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="section">
        <div className="container">
          <motion.div {...fadeUp} className="max-w-2xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary-pink mb-4">
              All-Inclusive
            </p>
            <h2 className="heading-2 text-gray-900 mb-4">What's Included in Every Rental</h2>
            <p className="text-lg text-gray-600 font-light">
              Everything you need for an unforgettable photo booth experience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {includedItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start gap-4 bg-white rounded-2xl p-6 shadow-soft hover:shadow-lg transition-all duration-300"
              >
                <CheckCircleIcon className="h-6 w-6 text-primary-pink flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-gray-600 font-light text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            {...fadeUp}
            className="max-w-3xl mx-auto mt-16 bg-gradient-to-br from-primary-pink/10 to-purple-100/60 rounded-3xl p-8 md:p-12 text-center"
          >
            <h3 className="heading-3 text-gray-900 mb-4">Need More Options?</h3>
            <p className="text-lg text-gray-600 font-light leading-relaxed mb-2">
              Need more time? Want a custom backdrop? Looking to brand our equipment? Just ask — we've got options.
            </p>
            <p className="text-lg text-gray-600 font-light leading-relaxed">
              Live-action add-ons like money guns and bubble machines available for an extra fee.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <motion.div {...fadeUp} className="max-w-3xl mx-auto text-center">
            <h2 className="heading-2 text-gray-900 mb-6">Let's Create Something Unforgettable</h2>
            <p className="text-lg text-gray-600 font-light mb-8 max-w-2xl mx-auto">
              Ready to make your Atlanta event truly special? Contact us to discuss your
              requirements and get a custom quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book-now" className="btn-primary">
                Book Now
              </Link>
              <Link to="/contact" className="btn-secondary">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
