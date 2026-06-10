import ProductCard from './ProductCard';
import { PRODUCTS } from '../data';
import { motion } from 'framer-motion';

export default function FeaturedProducts() {
  return (
    <section id="products" className="py-20 bg-nude-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-stone-800">Nuestros Favoritos</h2>
          <div className="w-16 h-1 bg-pink-300 rounded-full mx-auto mt-6"></div>
          <p className="mt-6 text-stone-600 max-w-2xl mx-auto">
            Descubrí la selección de prendas que armamos para esta temporada.
            Consultanos por stock y otras opciones.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
