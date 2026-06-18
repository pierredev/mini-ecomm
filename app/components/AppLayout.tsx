import React from "react";
import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import type { CartItem } from "./Cart";

// Context to manage the shopping cart state
const CartContext = React.createContext<{
    cartItems: CartItem[];
    setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
}>({
    cartItems: [],
    setCartItems: () => {},
});

export function AppLayout() {
  const [cartItems, setCartItems] = React.useState<CartItem[]>([]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <CartContext.Provider value={{
        cartItems,
        setCartItems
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