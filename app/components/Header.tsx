import React from "react";
import { Link, NavLink } from "react-router";
import { CartContext } from "./AppLayout";

export default function Header() {
    const { cartItems } = React.useContext(CartContext);
    
    const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

    return (
        <header className="bg-gray-800 text-white p-4">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-xl font-bold">
                    #E-commerce App
                </Link>
                <nav className="flex items-center space-x-4">
                    <NavLink 
                        to="products" 
                        end
                        className={({ isActive }) => isActive ? "mr-4 hover:underline text-orange-500" : "mr-4 hover:underline"}
                    >
                        Produits
                    </NavLink>
                    <NavLink 
                        to="cart" 
                        className={({ isActive }) => isActive ? "relative hover:underline text-orange-500" : "relative hover:underline"}
                    >
                        {totalQuantity > 0 && (
                            <span className="cart-badge">{totalQuantity}</span>
                        )}
                        Mon panier
                    </NavLink>
                </nav>
            </div>
        </header>
    );  
}