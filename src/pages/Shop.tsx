import React, { useState, useEffect } from "react";
import { collection, getDocs, query, limit } from "firebase/firestore";
import { db } from "@/src/lib/firebase";
import { Product } from "@/src/types";
import ProductCard from "@/src/components/ProductCard";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/src/lib/utils";

export default function Shop({ onAddToCart }: { onAddToCart: (p: Product) => void }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Outerwear", "Essentials", "Bottoms", "Accessories"];

  useEffect(() => {
    async function fetchProducts() {
      try {
        const q = query(collection(db, "products"), limit(12));
        const snapshot = await getDocs(q);
        const productsList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        setProducts(productsList);
        setFilteredProducts(productsList);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  useEffect(() => {
    if (activeCategory === "All") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category === activeCategory));
    }
  }, [activeCategory, products]);

  const scrollToProducts = () => {
    const element = document.getElementById("collection-grid");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="pb-24">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover"
            alt="Hero Background"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-6">Sustainable • Minimal • Timeless</p>
            <h1 className="text-6xl md:text-8xl font-display font-medium leading-[1.1] mb-8">
              Forged for the <br />
              <span className="italic">Modern Mind.</span>
            </h1>
            <button 
              onClick={scrollToProducts}
              className="group flex items-center bg-white text-brand-primary px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-brand-accent hover:text-white transition-all"
            >
              Discover Collection
              <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={16} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Product Grid */}
      <section id="collection-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-6 md:space-y-0">
          <div>
            <h2 className="text-4xl font-display font-medium mb-4">Latest Arrivals</h2>
            <p className="text-gray-500 text-sm">Carefully crafted essentials for your daily rotation.</p>
          </div>
          <div className="flex space-x-8 text-xs font-bold uppercase tracking-widest">
            {categories.map((cat) => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "transition-all pb-1 border-b-2",
                  activeCategory === cat ? "text-brand-accent border-brand-accent" : "text-gray-400 hover:text-brand-primary border-transparent"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[3/4] bg-gray-100 mb-4" />
                <div className="h-4 bg-gray-100 w-2/3 mb-2" />
                <div className="h-4 bg-gray-100 w-1/3" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-16">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={onAddToCart} 
                />
              ))
            ) : (
              <div className="col-span-full py-24 text-center border border-dashed border-gray-200">
                <p className="text-gray-400 text-sm italic">No products found in this category.</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Featured Quote */}
      <section className="bg-brand-secondary py-32 mt-32 overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl md:text-5xl font-display font-light italic leading-tight mb-12">
              "Minimalism is not about having less, it's about making room for more of what matters."
            </h3>
            <div className="w-12 h-[1px] bg-brand-accent mx-auto" />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
