import { Link } from "react-router";
import { CartContext } from "./AppLayout";
import React from "react";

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
                    <Link to="products" className="mr-4 hover:underline">
                        Produits
                    </Link>
                    <Link to="cart" className="relative hover:underline">
                        {totalQuantity > 0 && (
                            <span className="cart-badge">{totalQuantity}</span>
                        )}
                        Mon panier
                    </Link>
                </nav>
            </div>
        </header>
    );  
}