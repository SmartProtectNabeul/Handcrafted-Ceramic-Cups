import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CollectionGrid } from './components/CollectionGrid';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { CartDrawer } from './components/CartDrawer';
import { FloatingCartButton } from './components/FloatingCartButton';
import { ToastBanner } from './components/ToastBanner';

export function App() {
  return (
    <CartProvider>
      <div className="page-shell">
        <Navbar />
        <main>
          <Hero />
          <CollectionGrid />
          <AboutSection />
        </main>
        <ContactFooter />
        <FloatingCartButton />
        <ToastBanner />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}

export default App;
