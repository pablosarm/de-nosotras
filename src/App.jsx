import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Categories from './components/Categories';
import FeaturedProducts from './components/FeaturedProducts';
import HowToBuy from './components/HowToBuy';
import CircularFashion from './components/CircularFashion';
import InstagramSection from './components/InstagramSection';
import ContactFooter from './components/ContactFooter';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen bg-nude-100 bg-grain selection:bg-pink-300 selection:text-white font-sans text-stone-800">
      <Header />
      <main>
        <Hero />
        <About />
        <Categories />
        <FeaturedProducts />
        <HowToBuy />
        <CircularFashion />
        <InstagramSection />
      </main>
      <ContactFooter />
      <WhatsAppButton />
    </div>
  );
}

export default App;
