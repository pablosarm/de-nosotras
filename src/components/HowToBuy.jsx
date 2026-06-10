import { Search, MessageCircle, CreditCard, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HowToBuy() {
  const steps = [
    {
      id: 1,
      title: "Elegí tu prenda",
      description: "Navegá por nuestra colección y encontrá lo que te encanta.",
      icon: <Search className="w-6 h-6 text-pink-500" />
    },
    {
      id: 2,
      title: "Consultanos",
      description: "Hablamos por WhatsApp o Instagram para sacarte cualquier duda.",
      icon: <MessageCircle className="w-6 h-6 text-pink-500" />
    },
    {
      id: 3,
      title: "Coordinamos",
      description: "Arreglamos el método de pago y el envío o retiro de tu prenda.",
      icon: <CreditCard className="w-6 h-6 text-pink-500" />
    },
    {
      id: 4,
      title: "Disfrutá",
      description: "¡Listo! Ya tenés tu nueva prenda favorita elegida con amor.",
      icon: <Heart className="w-6 h-6 text-pink-500" />
    }
  ];

  return (
    <section id="how-to-buy" className="py-20 bg-nude-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-stone-800">Cómo comprar</h2>
          <div className="w-16 h-1 bg-pink-300 rounded-full mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div 
              key={step.id} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="text-center relative group"
            >
              <div className="w-16 h-16 mx-auto bg-pink-100 rounded-full flex items-center justify-center mb-6 relative z-10 shadow-sm border border-pink-200 group-hover:bg-pink-200 transition-colors duration-300">
                {step.icon}
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-stone-800 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-md">
                  {step.id}
                </div>
              </div>
              <h3 className="text-xl font-bold text-stone-800 mb-3">{step.title}</h3>
              <p className="text-stone-600">{step.description}</p>
              
              {/* Connector line for desktop */}
              {step.id !== 4 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-pink-200 -z-0"></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
