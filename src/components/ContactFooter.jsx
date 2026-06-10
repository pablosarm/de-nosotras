import { MapPin, MessageCircle, Heart } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data';

const InstagramIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function ContactFooter() {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}`;

  return (
    <footer className="bg-stone-800 text-stone-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          <div className="text-center md:text-left">
            <h3 className="font-['Great_Vibes'] text-4xl text-pink-300 mb-6">
              de Nosotras
            </h3>
            <p className="text-stone-400 max-w-xs mx-auto md:mx-0 leading-relaxed">
              Un proyecto creado con mucho amor para ofrecerte moda nueva y circular. 
              Prendas elegidas pensando en que te sientas cómoda y linda todos los días.
            </p>
          </div>

          <div className="text-center">
            <h4 className="text-lg font-bold text-white mb-6 tracking-wider uppercase">Contacto</h4>
            <div className="flex flex-col items-center gap-4">
              <a 
                href={whatsappLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-pink-300 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
              <a 
                href="https://instagram.com/de.nosotraslr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-pink-300 transition-colors"
              >
                <InstagramIcon className="w-5 h-5" />
                Instagram
              </a>
              <p className="flex items-center gap-2 text-stone-400 mt-2">
                <MapPin className="w-5 h-5" />
                La Rioja
              </p>
            </div>
            <p className="mt-6 text-sm italic text-pink-200">
              Pedidos por DM o WhatsApp
            </p>
          </div>

          <div className="text-center md:text-right">
            <h4 className="text-lg font-bold text-white mb-6 tracking-wider uppercase">Navegación</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="hover:text-pink-300 transition-colors">Sobre Nosotras</a></li>
              <li><a href="#products" className="hover:text-pink-300 transition-colors">Colección</a></li>
              <li><a href="#how-to-buy" className="hover:text-pink-300 transition-colors">Cómo Comprar</a></li>
              <li><a href="#circular" className="hover:text-pink-300 transition-colors">Moda Circular</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-stone-700 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-stone-500">
            &copy; {new Date().getFullYear()} De Nosotras. Todos los derechos reservados.
          </p>
          <p className="text-sm flex items-center gap-1 text-stone-400">
            Hecho con <Heart className="w-4 h-4 text-pink-500 fill-pink-500" /> para vos.
          </p>
        </div>
      </div>
    </footer>
  );
}
