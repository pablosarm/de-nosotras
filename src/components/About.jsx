import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-20 bg-nude-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full md:w-1/2"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Mamá e hija - De Nosotras" 
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-pink-300/10 mix-blend-multiply"></div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="w-full md:w-1/2 space-y-6"
          >
            <h2 className="text-4xl font-bold text-stone-800 flex items-center gap-3">
              Sobre nosotras
              <span className="text-pink-300">✨</span>
            </h2>
            <div className="w-16 h-1 bg-pink-300 rounded-full"></div>
            <p className="text-lg text-stone-600 leading-relaxed">
              Somos un proyecto entre mamá e hija, creado para mujeres reales. 
              Nacimos con la idea de ofrecer un espacio donde cada mujer pueda encontrar 
              prendas que unen <span className="font-semibold text-stone-800">estilo, comodidad y precios accesibles.</span>
            </p>
            <p className="text-lg text-stone-600 leading-relaxed">
              Creemos en la moda que te hace sentir bien, en el valor de darle una segunda 
              oportunidad a las prendas y en compartir esta pasión con ustedes. Bienvenidas 
              a nuestra comunidad.
            </p>
            <p className="font-['Great_Vibes'] text-3xl text-pink-400 pt-4">
              Con amor, nosotras.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
