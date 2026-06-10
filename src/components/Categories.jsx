import { CATEGORIES } from '../data';
import { motion } from 'framer-motion';

export default function Categories() {
  return (
    <section className="py-20 bg-nude-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-stone-800">Categorías</h2>
          <div className="w-16 h-1 bg-pink-300 rounded-full mx-auto mt-6"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((category, index) => (
            <motion.div 
              key={category.id} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="aspect-[4/5] w-full">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-stone-900/30 group-hover:bg-stone-900/40 transition-colors duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <h3 className="text-2xl font-bold text-white text-center drop-shadow-md tracking-wider">
                  {category.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
