import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  SparklesIcon,
  ArrowRightIcon,
  TruckIcon,
  GiftIcon,
  BoltIcon
} from '@heroicons/react/24/outline';
import { galleryItems } from '../data/galleryItems';
import { useRef, useEffect } from 'react';
import Seo from '../components/Seo';

const features = [
  {
    title: 'Stylish & Affordable',
    description: 'You shouldn\'t have to sacrifice style for your budget. We offer luxe experiences at prices that make sense.',
    icon: SparklesIcon,
  },
  {
    title: 'All-Inclusive Service',
    description: 'Delivery, setup, breakdown — we handle it all, so your only job is to enjoy the moment.',
    icon: TruckIcon,
  },
  {
    title: 'More Than Just Booths',
    description: 'We\'re your one-stop shop for event magic — think throne chairs, balloon installs, marquee letters, and more.',
    icon: GiftIcon,
  },
  {
    title: 'Easy from Start to Finish',
    description: 'Booking is quick, communication is clear, and we\'re always just a message away. Planning your event should feel exciting — not stressful.',
    icon: BoltIcon,
  },
];

const services = [
  {
    title: '360° Video Booth',
    description: 'Create viral content',
    image: '/images/services/360-booth.webp',
    href: '/360-photo-booth-rental-atlanta',
  },
  {
    title: 'Selfie Photo Booth',
    description: 'Classic meets modern',
    image: '/images/services/selfie-booth.webp',
    href: '/selfie-photo-booth-rental-atlanta',
  },
  {
    title: 'Deluxe Selfie Booth',
    description: 'Premium experience with props',
    image: '/images/services/deluxe selfie booth.webp',
    href: '/dslr-photo-booth-rental-atlanta',
  },
  {
    title: 'Event Rentals',
    description: 'Balloon art, throne chairs, marquee letters & more',
    image: '/images/services/event-rentals.webp',
    href: '/services#event-rentals',
  },
];

const testimonials = [
  {
    quote: "The 360° booth was the highlight of our wedding! Everyone was obsessed with the videos.",
    author: "Sarah & Mike",
    event: "Wedding",
  },
  {
    quote: "Professional, fun, and made our corporate event unforgettable. The instant sharing feature was a hit!",
    author: "TechCorp Inc.",
    event: "Corporate Event",
  },
  {
    quote: "The red carpet setup made our guests feel like celebrities. Absolutely worth every penny!",
    author: "Jessica",
    event: "Birthday Party",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function Home() {
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    let scrollAmount = 0;
    const scrollStep = 320; // px to scroll each time (matches card width + gap)
    const interval = setInterval(() => {
      if (!carousel) return;
      if (carousel.scrollLeft + carousel.offsetWidth >= carousel.scrollWidth) {
        // If at end, scroll back to start
        carousel.scrollTo({ left: 0, behavior: 'smooth' });
        scrollAmount = 0;
      } else {
        scrollAmount += scrollStep;
        carousel.scrollTo({ left: scrollAmount, behavior: 'smooth' });
      }
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pt-16">
      <Seo
        title="Atlanta Photo Booth Rental | 360 & Selfie Booths | In The Moment ATL"
        description="Luxury photo booth rentals in Atlanta, GA. 360 video booths, selfie booths & event rentals for weddings, corporate events & parties. Delivery, setup & attendant included. Book today!"
        path="/"
      />
      {/* Hero Section */}
      <section
        className="relative py-32 md:py-44 flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "url('/images/banner.webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center 40%',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary-pink mb-6">
              In The Moment ATL
            </p>
            <h1 className="heading-1 text-white mb-6">
              Atlanta Photo Booth Rentals
              <span className="block italic">That Turn Moments Into Memories</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed mb-10">
              Luxury 360 video booths, selfie booths, and event rentals for weddings, corporate
              events, and celebrations across metro Atlanta.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book-now" className="btn-primary">
                Book Now
              </Link>
              <Link to="/services" className="btn-secondary">
                View Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Moments Section */}
      <section className="section bg-gray-50 overflow-hidden">
        <div className="container">
          <motion.div {...fadeUp} className="max-w-2xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary-pink mb-4">
              Gallery
            </p>
            <h2 className="heading-2 text-gray-900 mb-4">Featured Moments</h2>
            <p className="text-lg text-gray-600 font-light">
              Take a peek at some of our favorite captures
            </p>
          </motion.div>

          <div className="relative">
            <motion.div
              ref={carouselRef}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {galleryItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex-none w-[300px] snap-center"
                >
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-soft group">
                    {item.type === 'video' ? (
                      <video
                        src={item.image}
                        controls
                        autoPlay
                        muted
                        loop
                        className="w-full h-full object-cover"
                        poster="/images/gallery/video-poster.jpg"
                      />
                    ) : (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <div className="text-white">
                        <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                        <p className="text-sm opacity-90">{item.category}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="text-center mt-8">
            <Link to="/gallery" className="btn-secondary inline-flex items-center">
              View Full Gallery
              <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section">
        <div className="container">
          <motion.div {...fadeUp} className="max-w-2xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary-pink mb-4">
              Why Choose Us
            </p>
            <h2 className="heading-2 text-gray-900 mb-4">Why Choose In The Moment?</h2>
            <p className="text-lg text-gray-600 font-light">
              We don't just show up — we show out. Here's why our clients love working with us:
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-soft hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="mb-6 flex items-center justify-center h-12 w-12 rounded-xl bg-primary-pink/10">
                  <feature.icon className="h-6 w-6 text-primary-pink" />
                </div>
                <h3 className="text-xl font-display font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 font-light leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <motion.div {...fadeUp} className="max-w-2xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary-pink mb-4">
              Services
            </p>
            <h2 className="heading-2 text-gray-900 mb-4">Featured Services</h2>
            <p className="text-lg text-gray-600 font-light">
              Discover our range of premium Atlanta photo booth experiences.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <Link to={service.href} className="block">
                  <div className="relative overflow-hidden">
                    <div className="h-[320px] bg-white flex items-center justify-center">
                      <img
                        src={service.image}
                        alt={service.title + ' Atlanta photobooth rental'}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </div>
                  <div className="p-6 border-t border-gray-100">
                    <h3 className="text-xl font-display font-bold text-gray-900 mb-1">{service.title}</h3>
                    <p className="text-gray-600 font-light text-sm">{service.description}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section">
        <div className="container">
          <motion.div {...fadeUp} className="max-w-2xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary-pink mb-4">
              Testimonials
            </p>
            <h2 className="heading-2 text-gray-900 mb-4">What People Are Saying</h2>
            <p className="text-lg text-gray-600 font-light">
              Join hundreds of satisfied clients who chose In The Moment
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-soft hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <p className="text-4xl text-primary-pink font-display leading-none mb-4">"</p>
                <p className="text-gray-600 font-light leading-relaxed mb-6">{testimonial.quote}</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.author}</p>
                  <p className="text-sm text-primary-pink">{testimonial.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <motion.div
            {...fadeUp}
            className="max-w-4xl mx-auto text-center bg-gradient-to-br from-primary-pink/10 to-purple-100/60 rounded-3xl px-8 py-16 md:py-20"
          >
            <h2 className="heading-2 text-gray-900 mb-4">Ready to Create Unforgettable Memories?</h2>
            <p className="text-lg text-gray-600 font-light mb-8 max-w-xl mx-auto">
              Let's make your Atlanta event truly special with our premium photo booth experiences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book-now" className="btn-primary inline-flex items-center">
                Book Now
                <ArrowRightIcon className="ml-2 h-5 w-5" />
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
