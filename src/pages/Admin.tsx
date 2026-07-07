import { useState, useEffect, FormEvent } from "react";
import { collection, getDocs, addDoc, deleteDoc, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { db } from "@/src/lib/firebase";
import { Product, Order } from "@/src/types";
import { formatPrice } from "@/src/lib/utils";
import { Plus, Trash2, Package, ShoppingCart, RefreshCw, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

export default function Admin() {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');

  // Form state
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '', price: 0, category: 'Essentials', description: '', imageUrl: '', stock: 10, sizes: ['S', 'M', 'L', 'XL']
  });

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    try {
      const pSnapshot = await getDocs(collection(db, "products"));
      setProducts(pSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product)));
      
      const oSnapshot = await getDocs(collection(db, "orders"));
      setOrders(oSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order)));
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleAddProduct(e: FormEvent) {
    e.preventDefault();
    try {
      await addDoc(collection(db, "products"), newProduct);
      setNewProduct({ name: '', price: 0, category: 'Essentials', description: '', imageUrl: '', stock: 10, sizes: ['S', 'M', 'L', 'XL'] });
      fetchData();
    } catch (error) {
      console.error("Error adding product:", error);
    }
  }

  async function handleDeleteProduct(id: string) {
    try {
      await deleteDoc(doc(db, "products", id));
      fetchData();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  }

  async function seedData() {
    const sampleProducts = [
      { name: "Raw Denim Jacket", price: 180, category: "Outerwear", description: "Italian selvedge denim, boxy fit.", imageUrl: "https://images.unsplash.com/photo-1576905341935-40dc1bed450c?auto=format&fit=crop&q=80&w=800", stock: 15, sizes: ["M", "L"] },
      { name: "Heavyweight Tee", price: 65, category: "Essentials", description: "300gsm organic cotton.", imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800", stock: 50, sizes: ["S", "M", "L", "XL"] },
      { name: "Linen Trousers", price: 140, category: "Bottoms", description: "Breathable linen, relaxed cut.", imageUrl: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800", stock: 20, sizes: ["30", "32", "34"] },
      { name: "Canvas Tote", price: 45, category: "Accessories", description: "Durable 18oz canvas.", imageUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800", stock: 30, sizes: ["OS"] }
    ];

    for (const p of sampleProducts) {
      await addDoc(collection(db, "products"), p);
    }
    fetchData();
  }

  async function updateOrderStatus(id: string, status: string) {
    try {
      await updateDoc(doc(db, "orders", id), { status });
      fetchData();
    } catch (error) {
      console.error("Error updating order:", error);
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-display font-medium mb-2">Management Console</h1>
          <p className="text-gray-500 text-sm italic">Forging the backbone of your brand.</p>
        </div>
        <button 
          onClick={seedData}
          className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest bg-brand-secondary px-6 py-3 hover:bg-gray-200 transition-colors"
        >
          <RefreshCw size={14} />
          <span>Seed Store</span>
        </button>
      </div>

      <div className="flex space-x-8 mb-8 border-b border-gray-100">
        <button 
          onClick={() => setActiveTab('products')}
          className={`flex items-center space-x-2 pb-4 text-sm font-bold uppercase tracking-widest transition-all ${activeTab === 'products' ? 'border-b-2 border-brand-accent text-brand-accent' : 'text-gray-400'}`}
        >
          <Package size={16} />
          <span>Inventory</span>
        </button>
        <button 
          onClick={() => setActiveTab('orders')}
          className={`flex items-center space-x-2 pb-4 text-sm font-bold uppercase tracking-widest transition-all ${activeTab === 'orders' ? 'border-b-2 border-brand-accent text-brand-accent' : 'text-gray-400'}`}
        >
          <ShoppingCart size={16} />
          <span>Orders ({orders.length})</span>
        </button>
      </div>

      {activeTab === 'products' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Add Form */}
          <div className="lg:col-span-1">
            <div className="bg-brand-secondary p-8 rounded-sm sticky top-32">
              <h3 className="text-lg font-display font-bold uppercase tracking-widest mb-6 flex items-center">
                <Plus size={18} className="mr-2" /> New Product
              </h3>
              <form onSubmit={handleAddProduct} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-2">Name</label>
                  <input 
                    required 
                    value={newProduct.name}
                    onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                    className="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors" 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-2">Price</label>
                    <input 
                      required type="number"
                      value={newProduct.price}
                      onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})}
                      className="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:outline-none" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-2">Stock</label>
                    <input 
                      required type="number"
                      value={newProduct.stock}
                      onChange={e => setNewProduct({...newProduct, stock: Number(e.target.value)})}
                      className="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:outline-none" 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-2">Category</label>
                  <select 
                    value={newProduct.category}
                    onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                    className="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:outline-none"
                  >
                    <option>Essentials</option>
                    <option>Outerwear</option>
                    <option>Bottoms</option>
                    <option>Accessories</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-2">Image URL</label>
                  <input 
                    value={newProduct.imageUrl}
                    onChange={e => setNewProduct({...newProduct, imageUrl: e.target.value})}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:outline-none" 
                  />
                </div>
                <button className="w-full bg-brand-primary text-white py-4 text-xs font-bold uppercase tracking-widest hover:bg-brand-accent transition-colors">
                  Create Product
                </button>
              </form>
            </div>
          </div>

          {/* List */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {products.map((product) => (
                <div key={product.id} className="flex items-center p-4 border border-gray-100 hover:border-gray-200 transition-colors group">
                  <img src={product.imageUrl || 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=800'} className="w-16 h-20 object-cover bg-gray-100 mr-6" />
                  <div className="flex-grow">
                    <h4 className="text-sm font-bold uppercase tracking-widest mb-1">{product.name}</h4>
                    <p className="text-xs text-gray-400">{product.category} • {product.stock} in stock</p>
                  </div>
                  <div className="text-right mr-8">
                    <p className="text-sm font-bold">{formatPrice(product.price)}</p>
                  </div>
                  <button 
                    onClick={() => handleDeleteProduct(product.id)}
                    className="p-2 text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
              {products.length === 0 && !loading && (
                <div className="text-center py-20 text-gray-400 border border-dashed">
                  Empty inventory.
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {orders.map((order) => (
            <div key={order.id} className="border border-gray-100 p-8">
              <div className="flex justify-between items-start mb-8 pb-8 border-b border-gray-50">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-brand-accent mb-2">Order ID: {order.id?.slice(-8)}</p>
                  <h3 className="text-xl font-display font-medium">{order.customerName}</h3>
                  <p className="text-sm text-gray-500">{order.email}</p>
                </div>
                <div className="text-right">
                  <div className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 mb-4 inline-block ${
                    order.status === 'delivered' ? 'bg-green-50 text-green-600' : 'bg-brand-secondary text-brand-primary'
                  }`}>
                    {order.status}
                  </div>
                  <p className="text-2xl font-display font-medium">{formatPrice(order.total)}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-4">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span className="text-gray-600">{item.name} <span className="text-[10px] ml-2 opacity-50">x{item.quantity}</span></span>
                      <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-end space-x-4">
                  {order.status !== 'delivered' && (
                    <button 
                      onClick={() => updateOrderStatus(order.id!, 'delivered')}
                      className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest border border-brand-primary px-6 py-3 hover:bg-brand-primary hover:text-white transition-all"
                    >
                      <CheckCircle size={14} />
                      <span>Mark as Delivered</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
          {orders.length === 0 && !loading && (
            <div className="text-center py-24 text-gray-400 border border-dashed">
              No orders yet.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
