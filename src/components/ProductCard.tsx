import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Product } from "@/src/types";
import { formatPrice } from "@/src/lib/utils";
import { Plus } from "lucide-react";

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onAddToCart: (p: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-brand-secondary mb-4">
        <img
          src={product.imageUrl || 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=800'}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
        
        <button
          onClick={() => onAddToCart(product)}
          className="absolute bottom-4 right-4 bg-white text-brand-primary p-3 rounded-full shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-brand-accent hover:text-white"
        >
          <Plus size={20} />
        </button>

        {product.stock <= 0 && (
          <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
            Sold Out
          </div>
        )}
      </div>

      <Link to={`/product/${product.id}`}>
        <h3 className="text-sm font-medium mb-1 group-hover:text-brand-accent transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-500 text-xs mb-2">{product.category}</p>
        <p className="text-sm font-semibold">{formatPrice(product.price)}</p>
      </Link>
    </motion.div>
  );
}
