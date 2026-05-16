import React, { createContext, useContext, useState, ReactNode } from 'react';
import { QuoteItem } from './types';

interface QuoteContextType {
  items: QuoteItem[];
  addItem: (item: QuoteItem) => void;
  removeItem: (modelId: string, colorId: string) => void;
  updateQuantity: (modelId: string, colorId: string, packs: number) => void;
  clearCart: () => void;
  totalItems: number;
}

const QuoteContext = createContext<QuoteContextType | undefined>(undefined);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([]);

  const addItem = (newItem: QuoteItem) => {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.modelId === newItem.modelId && i.colorId === newItem.colorId
      );
      if (existing) {
        return prev.map((i) =>
          i.modelId === newItem.modelId && i.colorId === newItem.colorId
            ? { ...i, packs: i.packs + newItem.packs }
            : i
        );
      }
      return [...prev, newItem];
    });
  };

  const removeItem = (modelId: string, colorId: string) => {
    setItems((prev) => prev.filter((i) => !(i.modelId === modelId && i.colorId === colorId)));
  };

  const updateQuantity = (modelId: string, colorId: string, packs: number) => {
    setItems((prev) =>
      prev.map((i) =>
        i.modelId === modelId && i.colorId === colorId ? { ...i, packs } : i
      )
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((acc, curr) => acc + curr.packs, 0);

  return (
    <QuoteContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, totalItems }}>
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const context = useContext(QuoteContext);
  if (!context) throw new Error('useQuote must be used within a QuoteProvider');
  return context;
}
