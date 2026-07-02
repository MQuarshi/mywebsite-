import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryItems } from '../data/galleryItems';
import Seo from '../components/Seo';

const categories = ['All', 'Wedding', 'Corporate', 'Birthday', 'Graduation', 'Baby Shower', 'Anniversary'];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null);

  const filteredItems = selectedCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <div className="pt-16">
      <Seo
        title="Photo Booth Gallery | Atlanta Events | In The Moment ATL"
        description="See our Atlanta photo booth rentals in action — real weddings, corporate events, birthdays, graduations & baby showers across metro Atlanta."
        path="/gallery"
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
              Our Work
            </p>
            <h1 className="heading-1 text-gray-900 mb-6">Our Gallery</h1>
            <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
              Take a look at some of our favorite moments captured at events we've had the
              pleasure of being part of.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="section pt-0">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-pink/50 ${
                  selectedCategory === category
                    ? 'bg-primary-pink text-white shadow-soft'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-pink hover:text-primary-pink'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer shadow-soft hover:shadow-lg transition-all duration-300"
                onClick={() => setSelectedImage(item)}
              >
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
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-white text-center">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-sm">{item.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 text-white hover:text-primary-pink transition-colors"
                onClick={() => setSelectedImage(null)}
              >
                <svg
                  className="w-8 h-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
              {selectedImage.type === 'video' ? (
                <video
                  src={selectedImage.image}
                  controls
                  autoPlay
                  muted
                  loop
                  className="w-full h-auto rounded-lg"
                  poster="/images/gallery/video-poster.jpg"
                />
              ) : (
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-auto rounded-lg"
                />
              )}
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-bold">{selectedImage.title}</h3>
                <p className="text-sm">{selectedImage.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
} 