import React from "react";
import { CartContext } from "~/components/AppLayout";
import type { Product } from "~/components/Products/ProductCard";


// Custom hook to manage cart state, encapsulating the logic for adding, removing, and updating items in the cart.
const useCart = () => {
    const { cartItems, setCartItems } = React.useContext(CartContext);

    const addToCart = React.useCallback((product: Product) => {
        if (cartItems.some(item => item.id === product.id)) {
            // If the product is already in the cart, increase its quantity
            setCartItems((prevItems) => prevItems.map((item) =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        ));
        } else {
            // If the product is not in the cart, add it with quantity 1
            setCartItems((prevItems) => [...prevItems, { ...product, quantity: 1 }]);
        }
    }, [cartItems]);

    const removeFromCart = React.useCallback((productId: number) => {
        if (cartItems.some(item => item.id === productId)) {
            const itemToRemove = cartItems.find(item => item.id === productId);
            itemToRemove && setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
        }
    }, [cartItems]);

    const updateQuantity = React.useCallback((productId: number, quantity: number) => {
        if (quantity <= 0) {
            setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
            return;
        }

        setCartItems((prevItems) => prevItems.map((item) =>
            item.id === productId ? { ...item, quantity } : item
        ));
    }, [cartItems]);

    const handleQuantityUpdate = React.useCallback((productId: number, value: string) => {
        const quantity = Number(value);

        if (!value || !Number.isInteger(quantity) || quantity < 1) {
            return;
        }
        
        // Update the quantity in the cart
        updateQuantity(productId, quantity);
    }, [updateQuantity])
    
    return { cartItems, addToCart, removeFromCart, handleQuantityUpdate,updateQuantity };
}

export default useCart;