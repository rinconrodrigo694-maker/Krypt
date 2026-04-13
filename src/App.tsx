/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  ArrowRight, 
  Timer, 
  Instagram, 
  Twitter, 
  MessageSquare,
  ChevronRight,
  Plus,
  Minus,
  Trash2
} from 'lucide-react';
import { 
  BRAND_NAME, 
  HERO_CONTENT, 
  SOCIAL_PROOF, 
  PRODUCTS, 
  CATEGORIES,
  NEWSLETTER, 
  FOOTER 
} from './constants';

// --- Components ---

const Navbar = ({ cartCount, onOpenCart, onOpenMenu }: { cartCount: number, onOpenCart: () => void, onOpenMenu: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md border-b border-krypt-accent/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <a href="/" className="text-2xl font-display font-extrabold tracking-tight text-krypt-dark hover:text-krypt-accent transition-colors">
            {BRAND_NAME}<span className="text-krypt-accent">.</span>
          </a>
          <div className="hidden md:flex gap-8">
            {['COLLECTIONS', 'ARCHIVE', 'ABOUT'].map((item) => (
              <a key={item} href="#" className="text-[11px] font-bold tracking-widest text-krypt-dark/60 hover:text-krypt-accent transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={onOpenCart}
            className="relative p-2 hover:bg-krypt-accent/5 rounded-full transition-colors group"
          >
            <ShoppingBag className="w-5 h-5 group-hover:text-krypt-accent" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-krypt-accent text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
          <button onClick={onOpenMenu} className="p-2 text-krypt-dark hover:bg-krypt-accent/5 rounded-full transition-colors">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
};

const CountdownTimer = ({ endDate }: { endDate: string }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date(endDate).getTime();
    
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = target - now;

      if (distance < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [endDate]);

  return (
    <div className="flex gap-4 md:gap-8">
      {Object.entries(timeLeft).map(([label, value]) => (
        <div key={label} className="flex flex-col items-center">
          <span className="text-4xl md:text-6xl font-display font-extrabold text-krypt-accent tabular-nums">
            {value.toString().padStart(2, '0')}
          </span>
          <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-krypt-dark/40">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
};

const CartSidebar = ({ isOpen, onClose, cart, updateQuantity, removeFromCart }: any) => {
  const total = cart.reduce((acc: number, item: any) => acc + parseFloat(item.price) * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white border-l border-krypt-accent/10 z-[70] flex flex-col shadow-2xl"
          >
            <div className="p-8 border-b border-krypt-accent/5 flex justify-between items-center">
              <h2 className="text-xl font-display font-extrabold tracking-tight">CARRITO<span className="text-krypt-accent">.</span></h2>
              <button onClick={onClose} className="p-2 hover:bg-krypt-accent/5 rounded-full transition-colors">
                <X className="w-6 h-6 text-krypt-dark" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-20 h-20 bg-krypt-gray rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-8 h-8 opacity-20" />
                  </div>
                  <p className="font-bold text-sm tracking-widest text-krypt-dark/40">TU CARRITO ESTÁ VACÍO</p>
                  <button 
                    onClick={onClose}
                    className="text-xs font-bold text-krypt-accent border-b-2 border-krypt-accent pb-1 hover:opacity-70 transition-opacity"
                  >
                    VOLVER A LA TIENDA
                  </button>
                </div>
              ) : (
                cart.map((item: any) => (
                  <div key={item.id} className="flex gap-6 group">
                    <div className="w-28 h-28 bg-krypt-gray overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h3 className="text-sm font-bold tracking-tight text-krypt-dark">{item.name}</h3>
                        <p className="text-xs font-bold text-krypt-accent mt-1">${item.price}</p>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center bg-krypt-gray rounded-full px-2">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 hover:text-krypt-accent transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 hover:text-krypt-accent transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-krypt-dark/20 hover:text-krypt-accent transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 border-t border-krypt-accent/5 bg-krypt-gray space-y-6">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-xs text-krypt-dark/40 uppercase tracking-widest">Subtotal</span>
                  <span className="text-2xl font-display font-extrabold text-krypt-dark">${total.toFixed(2)}</span>
                </div>
                <button className="w-full bg-krypt-dark text-white py-5 font-display font-bold tracking-widest hover:bg-krypt-accent transition-all flex items-center justify-center gap-3">
                  FINALIZAR COMPRA <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};


const MobileMenu = ({ isOpen, onClose, onCategoryClick }: { isOpen: boolean, onClose: () => void, onCategoryClick: (cat: string) => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-md z-[80]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-sm bg-white z-[90] flex flex-col shadow-2xl"
          >
            <div className="p-8 border-b border-krypt-accent/5 flex justify-between items-center">
              <h2 className="text-xl font-display font-extrabold tracking-tight">CATEGORÍAS<span className="text-krypt-accent">.</span></h2>
              <button onClick={onClose} className="p-2 hover:bg-krypt-accent/5 rounded-full transition-colors">
                <X className="w-6 h-6 text-krypt-dark" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 flex flex-col justify-center">
              <nav className="space-y-8">
                {CATEGORIES.map((cat) => (
                  <motion.button
                    key={cat}
                    whileHover={{ x: 10 }}
                    onClick={() => onCategoryClick(cat)}
                    className="block text-4xl md:text-5xl font-display font-extrabold text-krypt-dark hover:text-krypt-accent transition-colors text-left"
                  >
                    {cat}
                  </motion.button>
                ))}
              </nav>
            </div>

            <div className="p-8 border-t border-krypt-accent/5 bg-krypt-gray space-y-4">
              <div className="flex gap-4">
                <Instagram className="w-5 h-5 opacity-30 hover:opacity-100 transition-opacity cursor-pointer" />
                <Twitter className="w-5 h-5 opacity-30 hover:opacity-100 transition-opacity cursor-pointer" />
              </div>
              <p className="text-[10px] font-bold text-krypt-dark/20 tracking-widest">
                KRYPT INDUSTRIAL © 2026
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// --- Main App ---

export default function App() {
  const [cart, setCart] = useState<any[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const addToCart = (product: any) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCategoryClick = (category: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(`cat-${category}`);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen selection:bg-krypt-accent selection:text-white bg-white">
      <Navbar 
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)} 
        onOpenMenu={() => setIsMenuOpen(true)}
      />
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
      />
      <MobileMenu 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)} 
        onCategoryClick={handleCategoryClick}
      />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden cyber-grid">
        <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/40 to-white z-10" />
        
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-10 grayscale"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1.5 bg-krypt-accent/5 border border-krypt-accent/20 text-krypt-accent text-[11px] font-bold tracking-[0.2em] mb-8 rounded-full">
              EST. 2026 / TOKYO - BERLIN
            </span>
            <h1 className="text-7xl md:text-[10rem] font-display font-extrabold leading-[0.85] mb-10 tracking-tight text-krypt-dark">
              {HERO_CONTENT.headline.split(' ').map((word, i) => (
                <span key={i} className={i === 1 ? 'text-krypt-accent' : ''}>
                  {word}{' '}
                </span>
              ))}
            </h1>
            <p className="max-w-2xl mx-auto text-base md:text-lg text-krypt-dark/60 font-medium leading-relaxed mb-12">
              {HERO_CONTENT.subheadline}
            </p>
            <div className="flex flex-col md:flex-row gap-6 justify-center">
              <button className="px-12 py-6 bg-krypt-dark text-white font-display font-bold tracking-widest hover:bg-krypt-accent transition-all duration-300 transform hover:-translate-y-1 shadow-xl shadow-krypt-dark/10">
                {HERO_CONTENT.cta}
              </button>
              <button className="px-12 py-6 border-2 border-krypt-dark/10 font-display font-bold tracking-widest hover:bg-krypt-dark hover:text-white transition-all duration-300 transform hover:-translate-y-1">
                VER LOOKBOOK
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3"
        >
          <span className="text-[10px] font-bold tracking-[0.3em] text-krypt-dark/20 uppercase">SCROLL</span>
          <div className="w-[2px] h-16 bg-gradient-to-b from-krypt-accent to-transparent" />
        </motion.div>
      </section>

      {/* Social Proof */}
      <section className="py-24 border-y border-krypt-dark/5 bg-krypt-gray/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-16 opacity-20 grayscale hover:grayscale-0 transition-all duration-700">
            {SOCIAL_PROOF.map((brand) => (
              <span key={brand.name} className="text-3xl md:text-5xl font-display font-extrabold tracking-tighter">
                {brand.logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-40 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
          <div>
            <span className="text-krypt-accent font-bold text-xs tracking-[0.3em] uppercase mb-4 block">Nuestra Selección</span>
            <h2 className="text-5xl md:text-7xl font-display font-extrabold text-krypt-dark">DESTACADOS<span className="text-krypt-accent">.</span></h2>
          </div>
          <a href="#" className="flex items-center gap-3 text-xs font-bold tracking-widest text-krypt-dark/40 hover:text-krypt-accent transition-colors group">
            VER TODO EL CATÁLOGO <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="space-y-32">
          {CATEGORIES.map((category) => (
            <div key={category} id={`cat-${category}`} className="scroll-mt-32">
              <div className="flex items-center gap-4 mb-12">
                <h3 className="text-2xl font-display font-extrabold text-krypt-dark tracking-tight">{category}</h3>
                <div className="flex-1 h-[1px] bg-krypt-dark/5" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                {PRODUCTS.filter(p => p.category === category).map((product, idx) => (
                  <motion.div 
                    key={product.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="group"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden bg-krypt-gray mb-6">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-6 left-6">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-[10px] font-bold tracking-widest text-krypt-dark shadow-sm">
                          {product.tag}
                        </span>
                      </div>
                      <div className="absolute inset-0 bg-krypt-dark/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button 
                          onClick={() => addToCart(product)}
                          className="bg-white text-krypt-dark p-5 rounded-full shadow-2xl transform translate-y-8 group-hover:translate-y-0 transition-all duration-500 hover:bg-krypt-accent hover:text-white"
                        >
                          <ShoppingBag className="w-6 h-6" />
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between items-start px-1">
                      <div>
                        <h3 className="text-base font-bold tracking-tight text-krypt-dark group-hover:text-krypt-accent transition-colors">{product.name}</h3>
                        <p className="text-xs font-medium text-krypt-dark/40 mt-1 uppercase tracking-wider">Premium Wear</p>
                      </div>
                      <span className="text-base font-bold text-krypt-accent">${product.price}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-40 relative overflow-hidden bg-krypt-gray/50">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-display font-extrabold mb-8 text-krypt-dark">ÚNETE A LA <span className="text-krypt-accent">RESISTENCIA.</span></h2>
            <p className="text-krypt-dark/50 mb-12 max-w-xl mx-auto text-lg font-medium">
              {NEWSLETTER.description}
            </p>
            <form className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder={NEWSLETTER.placeholder}
                className="flex-1 bg-white border-2 border-krypt-dark/5 px-8 py-5 font-bold text-sm focus:outline-none focus:border-krypt-accent transition-all shadow-sm"
              />
              <button className="bg-krypt-dark text-white px-12 py-5 font-display font-bold tracking-widest hover:bg-krypt-accent transition-all shadow-lg shadow-krypt-dark/10">
                {NEWSLETTER.cta}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 bg-white border-t border-krypt-dark/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
            <div className="space-y-8">
              <a href="/" className="text-4xl font-display font-extrabold tracking-tight text-krypt-dark">
                {BRAND_NAME}<span className="text-krypt-accent">.</span>
              </a>
              <p className="text-sm text-krypt-dark/40 leading-relaxed font-medium">
                REDEFINIENDO EL LÍMITE ENTRE LA MODA Y LA TECNOLOGÍA. DISEÑADO PARA LOS QUE NO TIENEN MIEDO AL FUTURO.
              </p>
            </div>
            
            <div>
              <h4 className="text-[11px] font-bold tracking-[0.3em] text-krypt-accent mb-10 uppercase">Navegación</h4>
              <ul className="space-y-5">
                {FOOTER.links.map(link => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm font-bold text-krypt-dark/60 hover:text-krypt-accent transition-colors">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-bold tracking-[0.3em] text-krypt-accent mb-10 uppercase">Legal</h4>
              <ul className="space-y-5">
                {FOOTER.legal.map(link => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm font-bold text-krypt-dark/60 hover:text-krypt-accent transition-colors">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-bold tracking-[0.3em] text-krypt-accent mb-10 uppercase">Social</h4>
              <div className="flex gap-5">
                <a href="#" className="p-4 bg-krypt-gray rounded-full hover:bg-krypt-accent hover:text-white transition-all group">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="p-4 bg-krypt-gray rounded-full hover:bg-krypt-accent hover:text-white transition-all group">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="p-4 bg-krypt-gray rounded-full hover:bg-krypt-accent hover:text-white transition-all group">
                  <MessageSquare className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-krypt-dark/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-[11px] font-bold text-krypt-dark/20 tracking-wider">
              © 2026 KRYPT INDUSTRIAL. TODOS LOS DERECHOS RESERVADOS.
            </p>
            <div className="flex gap-8 grayscale opacity-20">
              <span className="text-[11px] font-bold">VISA</span>
              <span className="text-[11px] font-bold">MASTERCARD</span>
              <span className="text-[11px] font-bold">APPLE PAY</span>
              <span className="text-[11px] font-bold">BITCOIN</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
