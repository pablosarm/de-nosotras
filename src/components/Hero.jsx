import { WHATSAPP_NUMBER } from '../data';
import { motion } from 'framer-motion';

export default function Hero() {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola!%20Vengo%20desde%20la%20web.%20Me%20gustar%C3%ADa%20hacer%20una%20consulta.`;

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1434389678369-184661a15a27?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Fondo De Nosotras" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-nude-100/50 to-nude-100"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-stone-800 mb-6 drop-shadow-sm">
            Moda nueva y circular <br className="hidden md:block"/> para mujeres reales
          </h1>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="mt-4 text-xl md:text-2xl text-stone-600 max-w-3xl mx-auto mb-10 font-light"
        >
          Prendas cómodas, lindas y accesibles, elegidas con amor.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4"
        >
          <a 
            href="#products" 
            className="w-full sm:w-auto px-8 py-3 bg-stone-800 text-white rounded-full font-medium hover:bg-stone-700 transition-all duration-300 transform hover:scale-105 shadow-md"
          >
            Ver prendas
          </a>
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3 bg-pink-100 text-stone-800 border border-pink-300 rounded-full font-medium hover:bg-pink-200 transition-all duration-300 transform hover:scale-105 shadow-sm"
          >
            Consultar por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
