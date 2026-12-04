import { createContext, useContext, useState } from "react";

const CartContext= createContext();

export const useCart= () => useContext(CartContext);

export const CartProvider= ({ children }) => {
  const [cart, setCart]= useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
      return [];
    }
  });

  const saveCart= (newCart) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const addToCart= (product) => {
    const existing= cart.find(item => item.id === product.id);

    if (existing) {
      saveCart(
        cart.map(item =>
          item.id=== product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      saveCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart= (id) => {
    saveCart(cart.filter(item => item.id !== id));
  };

  const updateQuantity= (id, quantity) => {
    if (quantity < 1) return;

    saveCart(
      cart.map(item =>
        item.id=== id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart= () => saveCart([]);

  const cartCount= cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal= cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal
      }}
    >
      {children}
    </CartContext.Provider>
  );
};