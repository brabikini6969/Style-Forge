import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/src/lib/firebase";
import { Product, CartItem } from "@/src/types";
import { formatPrice } from "@/src/lib/utils";
import { ArrowLeft, ShoppingBag, Truck, RotateCcw, Info } from "lucide-react";
import { motion } from "motion/react";

export default function ProductDetail({ onAddToCart }: { onAddToCart: (item: CartItem) => void }) {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      if (!id) return;
      try {
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() } as Product);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  if (loading) return <div className="h-screen flex items-center justify-center">Loading...</div>;
  if (!product) return <div className="h-screen flex items-center justify-center">Product not found.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/" className="inline-flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-brand-primary mb-12 transition-colors">
        <ArrowLeft size={14} />
        <span>Back to Shop</span>
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
        {/* Image Gallery */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="aspect-[3/4] bg-brand-secondary overflow-hidden"
        >
          <img src={product.imageUrl || 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=800'} className="w-full h-full object-cover" />
        </motion.div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <div className="mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-accent mb-4">{product.category}</p>
            <h1 className="text-4xl md:text-5xl font-display font-medium mb-6 leading-tight">{product.name}</h1>
            <p className="text-2xl font-display font-medium mb-8">{formatPrice(product.price)}</p>
            <p className="text-gray-500 leading-relaxed max-w-md">{product.description}</p>
          </div>

          {/* Size Selector */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-[10px] font-bold uppercase tracking-widest">Select Size</h4>
              <button 
                onClick={() => alert("Size Guide: Standard fit. For an oversized look, select one size up.")}
                className="text-[10px] font-bold uppercase tracking-widest text-gray-400 border-b border-gray-400 pb-0.5 hover:text-brand-primary hover:border-brand-primary"
              >
                Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-4">
              {product.sizes?.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-14 h-14 flex items-center justify-center text-xs font-bold transition-all border ${
                    selectedSize === size ? 'bg-brand-primary text-white border-brand-primary' : 'bg-white text-brand-primary border-gray-200 hover:border-brand-primary'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button
            disabled={!selectedSize || product.stock <= 0}
            onClick={() => onAddToCart({ ...product, quantity: 1, selectedSize })}
            className="w-full bg-brand-primary text-white py-5 text-xs font-bold uppercase tracking-widest hover:bg-brand-accent transition-all disabled:opacity-50 flex items-center justify-center space-x-3 mb-12"
          >
            <ShoppingBag size={16} />
            <span>{product.stock > 0 ? (selectedSize ? 'Add to Bag' : 'Select a Size') : 'Sold Out'}</span>
          </button>

          {/* Benefits */}
          <div className="space-y-6 pt-12 border-t border-gray-100">
            <div className="flex items-start space-x-4">
              <Truck size={18} className="text-gray-400 mt-1" />
              <div>
                <h5 className="text-[10px] font-bold uppercase tracking-widest mb-1">Standard Shipping</h5>
                <p className="text-[10px] text-gray-400 leading-relaxed uppercase tracking-widest">2-4 Business days • Complimentary</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <RotateCcw size={18} className="text-gray-400 mt-1" />
              <div>
                <h5 className="text-[10px] font-bold uppercase tracking-widest mb-1">Extended Returns</h5>
                <p className="text-[10px] text-gray-400 leading-relaxed uppercase tracking-widest">30-day effortless return policy</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Info size={18} className="text-gray-400 mt-1" />
              <div>
                <h5 className="text-[10px] font-bold uppercase tracking-widest mb-1">Composition</h5>
                <p className="text-[10px] text-gray-400 leading-relaxed uppercase tracking-widest">Hand-crafted with sustainably sourced materials</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
