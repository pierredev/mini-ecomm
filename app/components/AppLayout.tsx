import React from "react";
import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import type { Product } from "./Products/ProductCard";
import type { CartItem } from "./Cart";

// Context to manage the shopping cart state
const CartContext = React.createContext<{
    cartItems: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (productId: number) => void;
    updateQuantity: (productId: number, quantity: number) => void;
}>({
    cartItems: [],
    addToCart: () => {},
    removeFromCart: () => {},
    updateQuantity: () => {},
});

export function AppLayout() {
  const [cartItems, setCartItems] = React.useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    if (cartItems.some(item => item.id === product.id)) {
      // If the product is already in the cart, increase its quantity
      setCartItems((prevItems) => prevItems.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      // If the product is not in the cart, add it with quantity 1
      setCartItems((prevItems) => [...prevItems, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId: number) => {
    if (cartItems.some(item => item.id === productId)) {
      const itemToRemove = cartItems.find(item => item.id === productId);
      if (itemToRemove && itemToRemove.quantity > 1) {  
        // If the product has a quantity greater than 1, decrease its quantity
        setCartItems((prevItems) => prevItems.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        ));
      } else {
        // If the product has a quantity of 1, remove it from the cart
        setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
      }
    }
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
      return;
    }

    setCartItems((prevItems) => prevItems.map((item) =>
      item.id === productId ? { ...item, quantity } : item
    ));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <CartContext.Provider value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity
      }}>
        <Header />
        <main className="pt-16 p-4 container mx-auto">
          <Outlet />
        </main>
      </CartContext.Provider>
      <Footer />
    </div>
  );
}

export { CartContext };