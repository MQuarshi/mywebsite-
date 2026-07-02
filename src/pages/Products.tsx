import { motion } from 'framer-motion';
import Seo from '../components/Seo';

const products = [
  {
    title: 'Photobooth E-book',
    description: 'Start your own profitable photo booth business with this beginner-friendly e-book packed with everything you need to launch with confidence. Learn about business setup, marketing, equipment, pricing, operations, and scaling.',
    image: '/images/products/ebook-cover.webp',
    cta: 'Buy Now',
    price: 10.99,
    type: 'digital',
    gumroadLink: 'https://qmekaila.gumroad.com/l/bzhmt',
  },
  {
    title: 'Digital Photobooth Props Pack',
    description: 'A downloadable bundle of fun, themed digital props for your virtual or in-person photo booth. Includes PNGs for easy printing or digital use.',
    image: '/images/digital-prop.webp',
    cta: 'Shop Digital Props',
    price: 19.99,
    type: 'digital',
    gumroadLink: 'https://qmekaila.gumroad.com/l/hybprp',
  },
];

export default function Products() {
  return (
    <div className="pt-16 min-h-screen bg-white">
      <Seo
        title="Photo Booth Business E-book & Digital Props | In The Moment ATL"
        description="Shop digital products from In The Moment ATL: a start-your-own photo booth business e-book and downloadable digital photo booth props packs."
        path="/products"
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
              Shop
            </p>
            <h1 className="heading-1 text-gray-900 mb-6">Shop Our Products</h1>
            <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
              Enhance your event with our exclusive digital and physical products.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section pt-0">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {products.map((product, idx) => (
              <motion.div
                key={product.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-soft hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col items-center p-8 text-center"
              >
                <div className="mb-6 aspect-[3/4] w-48 max-w-full rounded-2xl overflow-hidden bg-gray-50 flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="object-contain w-full h-full"
                    loading="lazy"
                  />
                </div>
                <h2 className="text-2xl font-display font-bold text-gray-900 mb-3">{product.title}</h2>
                <p className="text-gray-600 font-light leading-relaxed mb-4 flex-1">{product.description}</p>
                <p className="text-2xl font-display font-bold text-primary-pink mb-6">${product.price}</p>
                <a
                  href={product.gumroadLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  {product.cta}
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
