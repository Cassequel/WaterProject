import React from "react";
import type { CartItem } from "../types/cartItem";

interface CartContextType {
    cart: CartItem[];
    addToCart: (item: CartItem) => void;
    removeFromCart: (projectID: number) => void;
    clearCart: () => void;
}

const CartContext = React.createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({children}: {children: React.ReactNode}) => {
    const [cart, setCart] = React.useState<CartItem[]>([]);

    const addToCart = (item: CartItem) => {
        setCart(prevCart => {
            const existingItem = prevCart.find((c) => c.projectID === item.projectID);
            const updatedCart = prevCart.map((c) => 
                c.projectID === item.projectID ? {...c, donationAmount: c.donationAmount + item.donationAmount} : c
            );
            return existingItem ? updatedCart : [...prevCart, item];
        });
    };

    const removeFromCart = (projectID: number) => {
        setCart(prevCart => prevCart.filter(c => c.projectID !== projectID));
    }

    const clearCart = () => {
        setCart([]);
    }

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
}


export const useCart = () => {
    const context = React.useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}