import { motion } from 'framer-motion';
import Seo from '../components/Seo';
import { faqSchema } from '../lib/seo';

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/inmomentatl/?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw%3D%3D#',
    icon: (props: any) => (
      <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path
          fillRule="evenodd"
          d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@inmomentphotoatl?is_from_webapp=1&sender_device=pc',
    icon: (props: any) => (
      <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/people/In-the-Moment-360-Photo-Booth-Atl404/100094779220484/',
    icon: (props: any) => (
      <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path
          fillRule="evenodd"
          d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
];

const faqs = [
  {
    question: "What's included in a photo booth rental?",
    answer:
      'Each rental includes delivery, setup, an on-site attendant, unlimited photos or videos, custom overlays, a digital gallery, and instant sharing features. Our 360 booth also comes with LED lighting and a red carpet.',
  },
  {
    question: 'How much does a photo booth rental cost in Atlanta?',
    answer:
      'Pricing depends on the booth type, event duration, and any add-ons. Packages typically range from $300 to $800+. Reach out for a custom quote — we respond within 24 hours.',
  },
  {
    question: 'How far in advance should I book a photo booth?',
    answer:
      'We recommend booking 2 to 6 months in advance for weddings and 3 to 6 weeks for parties and corporate events. Popular Saturday dates in Atlanta fill up fastest.',
  },
  {
    question: 'How early do you arrive before the event?',
    answer:
      "We typically arrive 60 to 90 minutes early to set up and test equipment. We'll coordinate exact timing with your venue.",
  },
  {
    question: 'How much space does a photo booth need?',
    answer:
      'The selfie booth fits in roughly an 8x8 ft space, and the 360 booth needs about 10x10 ft. Both need access to a standard power outlet within 25 feet.',
  },
  {
    question: 'Do you provide props and backdrops?',
    answer:
      'Yes — trendy props are included with every rental. You can use your venue as the backdrop or add a custom backdrop as an upgrade.',
  },
  {
    question: 'Can photos and videos be customized with our names or logo?',
    answer:
      'Absolutely. Custom overlays with names, dates, event themes, or company logos are included with every rental.',
  },
  {
    question: 'What other event rentals do you offer?',
    answer:
      'We also rent out throne chairs, balloon garlands, and marquee letters. Bundle them with a booth for a discount.',
  },
  {
    question: 'Where do you deliver in Georgia?',
    answer:
      "We're based in Atlanta and serve the entire metro area, including Buckhead, Decatur, Marietta, Sandy Springs, Alpharetta, McDonough, and beyond. Travel fees may apply outside a 30-mile radius.",
  },
  {
    question: 'Do your photo booths work outdoors?',
    answer:
      'Yes, with a few conditions: we need a flat surface, access to power, and cover from direct sun and rain. Ask us about your outdoor venue when you book.',
  },
  {
    question: 'Is an attendant included with the rental?',
    answer:
      'Yes — a friendly, professional on-site experience director is included with every rental to keep everything running smoothly.',
  },
  {
    question: 'How do guests get their photos and videos?',
    answer:
      'Instantly, by text, email, or QR code. After the event, you also get access to a full online gallery of every capture.',
  },
  {
    question: 'How do I book?',
    answer:
      "Head to our Book Now page and fill out the inquiry form, or call (404) 200-5677. We'll follow up within 24 hours.",
  },
  {
    question: "What's your cancellation policy?",
    answer:
      'Cancellations made 14+ days in advance receive a full refund minus the deposit. Anything less is subject to partial refunds.',
  },
];

export default function Contact() {
  return (
    <div className="pt-16">
      <Seo
        title="Contact Us | Atlanta Photo Booth Rental | In The Moment ATL"
        description="Contact In The Moment ATL for Atlanta photo booth rentals. Call (404) 200-5677 or send a message — we respond within 24 hours. FAQs answered here too."
        path="/contact"
        jsonLd={[faqSchema(faqs)]}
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
              Get in Touch
            </p>
            <h1 className="heading-1 text-gray-900 mb-6">Contact Us</h1>
            <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section pt-0">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-10 rounded-2xl shadow-soft"
            >
              <h2 className="heading-3 text-gray-900 mb-8">Get in Touch</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Email</h3>
                  <a
                    href="mailto:qmekaila@gmail.com"
                    className="text-primary-pink hover:underline"
                  >
                    qmekaila@gmail.com
                  </a>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Phone</h3>
                  <a
                    href="tel:+14042005677"
                    className="text-primary-pink hover:underline"
                  >
                    (404) 200-5677
                  </a>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Business Hours</h3>
                  <p className="text-gray-700">
                    Monday - Friday: 9:00 AM - 12:00 AM<br />
                    Saturday: 9:00 AM - 12:00 AM<br />
                    Sunday: 9:00 AM - 12:00 AM
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Service Area</h3>
                  <p className="text-gray-700">
                    Atlanta & the entire metro area — Buckhead, Midtown, Decatur, Marietta,
                    Sandy Springs, Alpharetta, McDonough, and beyond.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
                  <div className="flex space-x-6">
                    {socialLinks.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        className="text-gray-400 hover:text-primary-pink transition-colors"
                      >
                        <span className="sr-only">{item.name}</span>
                        <item.icon className="h-6 w-6" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden shadow-soft"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3313.986073964479!2d-84.3880!3d33.7490!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f5048e3e8e8e8f%3A0x8e8e8e8e8e8e8e8e!2sAtlanta%2C%20GA!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Metro Atlanta photo booth service area map"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center mb-16"
          >
            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-primary-pink mb-4">
              FAQ
            </p>
            <h2 className="heading-2 text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600 font-light">
              Everything you need to know about our Atlanta photo booth rentals
            </p>
          </motion.div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3) }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 shadow-soft"
                >
                  <h3 className="text-xl font-display font-bold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-600 font-light leading-relaxed">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
