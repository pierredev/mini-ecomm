import React from "react";
import { CartContext } from "./AppLayout";
import type { Product } from "./Products/Products";

// add quantity to the Product type for cart items
export interface CartItem extends Product {
    quantity: number;
}

export default function Cart() {
    const { cartItems, removeFromCart, updateQuantity } = React.useContext(CartContext);
    const [editQuantities, setEditQuantities] = React.useState<Record<number, string>>({});

    function handleQuantityChange(productId: number, value: string) {
        // Be sure to only allow numeric input
        if (/^\d*$/.test(value)) {
            setEditQuantities((prev) => ({ ...prev, [productId]: value }));
        }
    }

    function handleQuantityUpdate(productId: number, value: string) {
        const quantity = Number(value);

        if (!value || !Number.isInteger(quantity) || quantity < 1) {
            // If the input is empty or invalid, reset to the current quantity in the cart
            setEditQuantities((prev) => (
                { ...prev, [productId]: String(cartItems.find(item => item.id === productId)?.quantity ?? 1) })
            );
            return;
        }
        
        // Update the quantity in the cart and clear the edit state (quantity) for that product
        updateQuantity(productId, quantity);
        setEditQuantities((prev) => {
            const newQuantities = { ...prev };
            delete newQuantities[productId];
            return newQuantities;
        });
    }
    
    function calculateTotalPrice() {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
    }

    function renderCartItems() {
        return (
            cartItems.length === 0 ? (
                <p>Votre panier est actuellement vide.</p>
            ) : (
                <>
                <div className="flex justify-end border-b border-gray-200 pb-2 mb-4">
                    <span className="font-light">Prix</span>
                </div>
                <ul>
                    {cartItems.map((item) => {
                        const quantityValue = editQuantities[item.id] ?? String(item.quantity);

                        return (
                            <li
                                key={item.id}
                                className="grid grid-cols-1 gap-3 py-2 border-b [grid-template-areas:'info_..._price''quantity_..._price'] sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] sm:[grid-template-areas:'info_quantity_price'] sm:items-start"
                            >
                                <div className="grid gap-3 [grid-area:info]">
                                    <div className="flex items-center gap-4">
                                        <img src={item.image} alt={item.title} className="w-12 h-12 object-contain" />
                                        <div>
                                            <h3 className="text-sm font-medium">{item.title}</h3>
                                            <p className="text-xs text-gray-500">{item.category}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2 [grid-area:quantity] sm:justify-self-end">
                                    <div className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-end">
                                        <label className="flex items-center gap-2">
                                            Quantité :
                                            <input
                                                type="number"
                                                min="1"
                                                step="1"
                                                inputMode="numeric"
                                                pattern="[0-9]*"
                                                value={quantityValue}
                                                onChange={(e) => {
                                                    const value = e.target.value;
                                                    handleQuantityChange(item.id, value);
                                                }}
                                                className="w-20 rounded-md border px-2 py-1 text-sm"
                                                aria-label={`Quantité de ${item.title}`}
                                            />
                                        </label>
                                        <button
                                            onClick={() => handleQuantityUpdate(item.id, quantityValue)}
                                            type="button"
                                            className="rounded-md border bg-gray-900 text-white hover:bg-gray-700 px-3 py-1.5 text-xs font-medium transition-colors duration-150 sm:text-sm cursor-pointer"
                                            aria-label={`Mettre à jour la quantité de ${item.title}`}
                                        >
                                            Mettre à jour
                                        </button>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        type="button"
                                        className="rounded-md border bg-red-600 text-white hover:bg-red-500 px-3 py-1.5 text-xs font-medium transition-colors duration-150 sm:text-sm sm:self-end cursor-pointer"
                                        aria-label={`Supprimer ${item.title} du panier`}
                                    >
                                        Supprimer
                                    </button>
                                </div>
                                <div className="flex items-center justify-end text-sm [grid-area:price] sm:justify-self-end">
                                    <p className="text-sm font-semibold">{item.price}€</p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
                <div className="flex justify-end mt-4">
                    <span className="text-lg font-semibold">Total : {calculateTotalPrice()}€</span>
                </div>
                </>
            )
        );
    }

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Mon Panier</h1>
            {renderCartItems()}
        </div>
    );
}