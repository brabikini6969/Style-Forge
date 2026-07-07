import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState, ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/src/lib/utils";

export default function Layout({ children, cartCount }: { children: ReactNode; cartCount: number }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Shop", path: "/" },
    { name: "Collection", path: "/collection" },
    { name: "Admin", path: "/admin" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-display font-semibold tracking-tighter uppercase">
                Style <span className="text-brand-accent">Forge</span>
              </Link>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-12">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "text-sm font-medium tracking-widest uppercase transition-colors hover:text-brand-accent",
                    location.pathname === link.path ? "text-brand-accent" : "text-brand-primary"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="flex items-center space-x-6">
              <Link to="/cart" className="relative text-brand-primary hover:text-brand-accent transition-colors">
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-brand-accent text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
              <button 
                className="md:hidden text-brand-primary"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden bg-white border-b border-gray-100"
            >
              <div className="px-4 pt-2 pb-6 space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-lg font-display font-medium py-2"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-grow pt-20">
        {children}
      </main>

      <footer className="bg-brand-secondary border-t border-gray-200 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="text-xl font-display font-bold tracking-tighter uppercase mb-6 block">
                Style Forge
              </Link>
              <p className="text-gray-500 max-w-sm">
                Forging the future of minimalist fashion. High-quality materials, sustainable practices, and timeless designs for the modern wardrobe.
              </p>
            </div>
            <div>
              <h4 className="font-bold uppercase text-xs tracking-widest mb-6">Quick Links</h4>
              <ul className="space-y-4 text-sm text-gray-600">
                <li><Link to="/" className="hover:text-brand-accent">Shop All</Link></li>
                <li><Link to="/#collection-grid" className="hover:text-brand-accent">New Arrivals</Link></li>
                <li><button onClick={() => alert("Our Story: Founded on the principles of brutalist minimalism.")} className="hover:text-brand-accent text-left">Our Story</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold uppercase text-xs tracking-widest mb-6">Newsletter</h4>
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you for joining. You have been forged into our inner circle.");
                  (e.target as HTMLFormElement).reset();
                }}
                className="flex"
              >
                <input 
                  required
                  type="email" 
                  placeholder="Email address" 
                  className="bg-transparent border-b border-brand-primary py-2 text-sm focus:outline-none w-full"
                />
                <button 
                  type="submit"
                  className="border-b border-brand-primary py-2 px-4 text-xs font-bold uppercase tracking-widest hover:text-brand-accent"
                >
                  Join
                </button>
              </form>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 flex justify-between items-center text-[10px] uppercase tracking-widest text-gray-400">
            <p>© 2026 Style Forge. All rights reserved.</p>
            <div className="flex space-x-6">
              <span className="hover:text-brand-primary cursor-pointer">Privacy Policy</span>
              <span className="hover:text-brand-primary cursor-pointer">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
