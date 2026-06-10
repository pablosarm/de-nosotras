import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE_BASE } from '../data';

export default function ProductCard({ product }) {
  const message = encodeURIComponent(`${WHATSAPP_MESSAGE_BASE}${product.name} (Talle: ${product.size})`);
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
      <div className="relative aspect-[3/4] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-3 right-3">
          <span className={`px-3 py-1 text-xs font-semibold rounded-full shadow-sm backdrop-blur-sm ${
            product.condition === 'Nuevo' 
              ? 'bg-white/90 text-stone-800' 
              : 'bg-pink-100/90 text-pink-800'
          }`}>
            {product.condition}
          </span>
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="text-xl font-bold text-stone-800 mb-1">{product.name}</h3>
        <p className="text-stone-500 text-sm mb-3">Talle: {product.size}</p>
        <p className="text-2xl font-semibold text-stone-800 mb-4">
          ${product.price.toLocaleString('es-AR')}
        </p>
        
        <a 
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center py-2.5 bg-stone-100 text-stone-800 font-medium rounded-lg hover:bg-pink-100 hover:text-pink-900 transition-colors duration-300"
        >
          Consultar
        </a>
      </div>
    </div>
  );
}
