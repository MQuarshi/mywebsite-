import { motion } from 'framer-motion';

const products = [
  {
    title: 'Photobooth E-book',
    description: 'Start your own profitable photo booth business with this beginner-friendly e-book packed with everything you need to launch with confidence. Learn about business setup, marketing, equipment, pricing, operations, and scaling.',
    image: '/images/products/ebook-cover.png',
    cta: 'Buy Now',
    price: 10.99,
    type: 'digital',
    gumroadLink: 'https://qmekaila.gumroad.com/l/bzhmt',
  },
  {
    title: 'Digital Photobooth Props Pack',
    description: 'A downloadable bundle of fun, themed digital props for your virtual or in-person photo booth. Includes PNGs for easy printing or digital use.',
    image: '/images/digital-prop.png',
    cta: 'Shop Digital Props',
    price: 19.99,
    type: 'digital',
    gumroadLink: 'https://qmekaila.gumroad.com/l/hybprp',
  },
];

export default function Products() {
  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-white via-primary-pink/5 to-purple-50">
      <section className="container py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h1 className="heading-2 mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary-pink to-purple-600 font-extrabold">
            Shop Our Products
          </h1>
          <p className="text-xl text-gray-700 font-light">
            Enhance your event with our exclusive digital and physical products.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {products.map((product, idx) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotate: 1 }}
              className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all flex flex-col items-center p-8 text-center"
            >
              <div className="mb-6 aspect-[3/4] w-48 max-w-full rounded-2xl overflow-hidden bg-white flex items-center justify-center shadow-xl border-2 border-gold-200 transition-transform duration-300 hover:scale-105">
                <img
                  src={product.image}
                  alt={product.title}
                  className="object-contain w-full h-full rounded-2xl"
                  loading="lazy"
                />
              </div>
              <h2 className="text-2xl font-bold text-primary-pink mb-2">{product.title}</h2>
              <p className="text-gray-700 mb-4 font-medium">{product.description}</p>
              <p className="text-2xl font-bold text-primary-pink mb-6">${product.price}</p>
              <a
                href={product.gumroadLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-block px-6 py-3 rounded-full font-bold text-lg shadow-md hover:bg-primary-pink hover:text-white transition-all duration-200"
              >
                {product.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
} 