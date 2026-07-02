import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SparklesIcon, TruckIcon, GiftIcon, BoltIcon } from '@heroicons/react/24/outline';
import Seo from '../components/Seo';

const whyChooseUs = [
  {
    icon: SparklesIcon,
    title: 'Stylish & Affordable',
    desc: "You shouldn't have to sacrifice style for your budget. We offer luxe experiences at prices that make sense.",
  },
  {
    icon: TruckIcon,
    title: 'All-Inclusive Service',
    desc: 'Delivery, setup, and breakdown are all included. We handle everything so your only job is to enjoy the moment.',
  },
  {
    icon: GiftIcon,
    title: 'More Than Just Booths',
    desc: 'We are your one-stop shop for event magic. We offer throne chairs, balloon installs, marquee letters, and more.',
  },
  {
    icon: BoltIcon,
    title: 'Easy from Start to Finish',
    desc: 'Booking is quick and communication is clear. We are always just a message away. Planning your event should feel exciting, not stressful.',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const About: React.FC = () => {
  return (
    <div className="bg-white pt-16">
      <Seo
        title="About Us | Atlanta Photo Booth Company | In The Moment ATL"
        description="Meet In The Moment ATL — a family-run Atlanta photo booth company delivering luxury 360 booths, selfie booths & event rentals with all-inclusive service."
        path="/about"
      />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-pink/5 to-white">
        <div className="container py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary-pink mb-6">
              About Us
            </p>
            <h1 className="heading-1 text-gray-900 mb-6">
              Making Every Moment
              <span className="block text-primary-pink italic">Unforgettable</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
              Atlanta's premier photo booth and event experience — where luxury meets celebration.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story & Mission Section */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
            {/* Images */}
            <motion.div {...fadeUp} className="relative mb-8 lg:mb-0">
              <div className="aspect-w-4 aspect-h-5 overflow-hidden rounded-2xl shadow-soft">
                <img
                  src="/images/about-story.webp"
                  alt="In The Moment team and story"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-4 md:-right-8 w-1/2 overflow-hidden rounded-2xl shadow-lg border-4 border-white hidden sm:block">
                <img
                  src="/images/about-story2.webp"
                  alt="In The Moment event setup"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Text */}
            <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.15 }}>
              <h2 className="heading-2 text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 font-light leading-relaxed mb-10">
                Founded with a passion for celebration and creativity, In The Moment Photo Booth
                Rental brings a touch of luxury and excitement to every event. We believe every
                milestone deserves to be captured in style, and our team is dedicated to making
                your memories shine.
              </p>
              <h2 className="heading-2 text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 font-light leading-relaxed mb-10">
                To deliver a premium, playful, and seamless photo booth experience that delights
                guests and elevates every occasion. We're committed to exceptional service,
                stunning setups, and unforgettable fun.
              </p>
              <Link to="/book-now" className="btn-primary">
                Book Now
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <motion.div {...fadeUp} className="max-w-2xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary-pink mb-4">
              Why Choose Us
            </p>
            <h2 className="heading-2 text-gray-900">
              The Difference Is in the Details
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {whyChooseUs.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-soft hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="mb-6 flex items-center justify-center h-12 w-12 rounded-xl bg-primary-pink/10">
                  <item.icon className="h-6 w-6 text-primary-pink" />
                </div>
                <h3 className="text-xl font-display font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container">
          <motion.div
            {...fadeUp}
            className="max-w-4xl mx-auto text-center bg-gradient-to-br from-primary-pink/10 to-purple-100/60 rounded-3xl px-8 py-16 md:py-20"
          >
            <h2 className="heading-2 text-gray-900 mb-4">Ready to Make Some Memories?</h2>
            <p className="text-lg text-gray-600 font-light mb-8 max-w-xl mx-auto">
              Let's bring the magic to your next event. Explore our services or book your date today.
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
    </div>
  );
};

export default About;
