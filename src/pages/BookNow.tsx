import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Seo from '../components/Seo';

export default function BookNow() {
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (formRef.current) {
      formRef.current.innerHTML = '';
    }
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = 'https://form.jotform.com/jsform/250005454188150';
    script.async = true;
    if (formRef.current) {
      formRef.current.appendChild(script);
    }
    return () => {
      if (formRef.current) {
        formRef.current.innerHTML = '';
      }
    };
  }, []);

  return (
    <div className="pt-16 min-h-screen bg-white">
      <Seo
        title="Book a Photo Booth in Atlanta | Get a Quote | In The Moment ATL"
        description="Book your Atlanta photo booth rental today. Get a custom quote for 360 booths, selfie booths & event rentals — we respond within 24 hours."
        path="/book-now"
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
              Reserve Your Date
            </p>
            <h1 className="heading-1 text-gray-900 mb-6">Book Now</h1>
            <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
              Fill out the form below to get a quote or reserve your Atlanta photo booth experience. We'll get back to you within 24 hours!
            </p>
          </motion.div>
        </div>
      </section>
      {/* Form Section */}
      <section className="section">
        <div className="container">
          <div className="flex justify-center">
            <div ref={formRef} style={{ width: '100%', maxWidth: 700, minHeight: 900 }} />
          </div>
        </div>
      </section>
    </div>
  );
} 