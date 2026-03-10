import React, { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Add product
  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  // Remove product
  const removeFromCart = (indexToRemove) => {
    setCart((prevCart) =>
      prevCart.filter((_, index) => index !== indexToRemove)
    );
  };

  // Subtotal (original price)
  const subTotal = cart.reduce((total, item) => {
    const original = Number(item.rupee.replace(/[^0-9.-]+/g, ""));
    return total + original;
  }, 0);

  // Final price (after discount)
  const totalAmount = cart.reduce((total, item) => {
    const price = Number(item.price.replace(/[^0-9.-]+/g, ""));
    return total + price;
  }, 0);

  // Total saved
  const totalSaved = subTotal - totalAmount;

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        subTotal,
        totalAmount,
        totalSaved,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};