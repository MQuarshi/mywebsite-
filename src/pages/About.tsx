import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SparklesIcon, TruckIcon, GiftIcon, BoltIcon } from '@heroicons/react/24/outline';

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

const About: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-primary-pink/10 via-white to-purple-100 min-h-screen pt-0 pb-12">
      {/* Hero Section */}
      <section
        className="relative py-28 md:py-36 flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "linear-gradient(rgba(255,105,180,0.3), rgba(128,90,213,0.2)), url('/images/about-story')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Animated Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-pink/30 via-purple-400/20 to-primary-pink/30 animate-gradient-x opacity-60" style={{ animationDuration: '18s' }} />
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg font-playful mb-4" style={{ textShadow: '0 0 32px #FF69B4, 0 0 16px #fff' }}>
              Meet the Magic Makers
            </h1>
            <p className="text-2xl md:text-3xl font-light text-white mb-8 drop-shadow-md" style={{ textShadow: '0 0 16px #fff, 0 0 8px #FF69B4' }}>
              Atlanta's Most Exciting Photo Booth & Event Experience
            </p>
            <Link to="/services" className="btn-primary bg-white text-primary-pink font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:bg-primary-pink hover:text-white transition-all duration-200 inline-flex items-center animate-bounce">
              View Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Our Story & Mission Section */}
      <section className="section bg-white/90 rounded-3xl shadow-xl max-w-5xl mx-auto my-12 p-8 md:p-16 border-4 border-gold-200">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            <img
              src="/images/about-story.png"
              alt="In The Moment team and story"
              className="w-full md:w-1/2 max-h-80 object-contain rounded-2xl shadow-xl border-4 border-gold-100 bg-white"
            />
            <img
              src="/images/about-story2.jpg"
              alt="In The Moment team and story 2"
              className="w-full md:w-1/2 max-h-80 object-contain rounded-2xl shadow-xl border-4 border-gold-100 bg-white"
            />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gold-600 mb-6 font-playful">Our Story</h2>
          <p className="text-lg md:text-xl text-gray-700 mb-8 font-light">
            Founded with a passion for celebration and creativity, In The Moment Photo Booth Rental brings a touch of luxury and excitement to every event. We believe every milestone deserves to be captured in style, and our team is dedicated to making your memories shine.
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gold-600 mb-6 font-playful">Our Mission</h2>
          <p className="text-lg md:text-xl text-gray-700 mb-2 font-light">
            To deliver a premium, playful, and seamless photo booth experience that delights guests and elevates every occasion. We're committed to exceptional service, stunning setups, and unforgettable fun.
          </p>
          <div className="flex justify-center mt-8 mb-8">
            <Link to="/book-now">
              <button className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-8 rounded-full shadow-lg text-lg transition-all border-2 border-gold-300">
                Book Now
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section bg-gradient-to-br from-primary-pink/10 via-white to-purple-100 py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <h2 className="heading-2 mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary-pink to-purple-600 font-extrabold font-playful">
              Why Choose Us?
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {whyChooseUs.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.07, rotate: -2 }}
                className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all flex flex-col items-center"
              >
                <div className="mb-6 flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-primary-pink to-purple-500 shadow-lg">
                  <item.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="heading-3 mb-3 text-primary-pink font-bold">{item.title}</h3>
                <p className="text-gray-700 text-lg leading-relaxed font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About; 