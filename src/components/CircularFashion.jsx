import { Recycle, Leaf, HeartHandshake } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CircularFashion() {
  const values = [
    {
      title: "Reutilizar",
      description: "Le damos nuevas historias a prendas hermosas que merecen seguir siendo usadas.",
      icon: <Recycle className="w-8 h-8 text-pink-500" />
    },
    {
      title: "Cuidar",
      description: "Extendiendo la vida útil de la ropa, ayudamos a disminuir el impacto ambiental.",
      icon: <Leaf className="w-8 h-8 text-pink-500" />
    },
    {
      title: "Elegir consciente",
      description: "Fomentamos un consumo más amable, donde la calidad importa más que la cantidad.",
      icon: <HeartHandshake className="w-8 h-8 text-pink-500" />
    }
  ];

  return (
    <section id="circular" className="py-20 bg-nude-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/3"
          >
            <h2 className="text-4xl font-bold text-stone-800 mb-6">Moda Circular</h2>
            <div className="w-16 h-1 bg-pink-300 rounded-full mb-8"></div>
            <p className="text-lg text-stone-700 leading-relaxed">
              La moda circular se trata de dar nuevas historias a cada prenda y ayudar a cuidar nuestro planeta. 
              Creemos que la ropa de calidad está hecha para durar y ser amada más de una vez.
            </p>
          </motion.div>
          
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-white/60 backdrop-blur-sm p-8 rounded-3xl text-center shadow-sm hover:shadow-lg transition-shadow group"
              >
                <div className="w-16 h-16 mx-auto bg-pink-100 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-stone-800 mb-3">{value.title}</h3>
                <p className="text-stone-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
