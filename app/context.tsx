"use client";
import React, { createContext, useContext, useState } from "react";

type CartItem = string;

interface AppContextType {
  cart: CartItem[];
  addToCart: (item: string) => void;
  isMenuOpen: boolean;
  toggleMenu: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const addToCart = (item: string) => {
    setCart((prev) => [...prev, item]);
    alert(`تمت إضافة "${item}" إلى السلة بنجاح!`);
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <AppContext.Provider value={{ cart, addToCart, isMenuOpen, toggleMenu }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};