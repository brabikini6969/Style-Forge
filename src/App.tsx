import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Layout from "./components/Layout";
import Shop from "./pages/Shop";
import Admin from "./pages/Admin";
import Cart from "./pages/Cart";
import ProductDetail from "./pages/ProductDetail";
import { CartItem, Product } from "./types";

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleAddToCart = (product: Product | CartItem) => {
    // If it's a basic product (from the shop grid), we'll assume a default size or redirect
    if ('selectedSize' in product) {
      setCart([...cart, product as CartItem]);
    } else {
      // Default to M if added from grid for simplicity, or we could redirect to detail
      setCart([...cart, { ...product, quantity: 1, selectedSize: 'M' }]);
    }
  };

  const handleRemoveFromCart = (index: number) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const clearCart = () => setCart([]);

  return (
    <Router>
      <Layout cartCount={cart.length}>
        <Routes>
          <Route path="/" element={<Shop onAddToCart={handleAddToCart} />} />
          <Route path="/collection" element={<Shop onAddToCart={handleAddToCart} />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/cart" element={<Cart cart={cart} onRemove={handleRemoveFromCart} onClear={clearCart} />} />
          <Route path="/product/:id" element={<ProductDetail onAddToCart={handleAddToCart} />} />
        </Routes>
      </Layout>
    </Router>
  );
}
