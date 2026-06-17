import { create } from "zustand";
import type { Hotspot, Product } from "@/types";

interface AppState {
  selectedHotspot: Hotspot | null;
  selectedProduct: Product | null;
  quoteItems: { productId: string; quantity: number }[];
  showInfoPanel: boolean;
  showQuotePanel: boolean;
  loadingProgress: number;
  isModelLoaded: boolean;

  setSelectedHotspot: (hotspot: Hotspot | null) => void;
  setSelectedProduct: (product: Product | null) => void;
  setShowInfoPanel: (show: boolean) => void;
  setShowQuotePanel: (show: boolean) => void;
  setLoadingProgress: (progress: number) => void;
  setIsModelLoaded: (loaded: boolean) => void;
  addToQuote: (productId: string) => void;
  removeFromQuote: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearQuote: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  selectedHotspot: null,
  selectedProduct: null,
  quoteItems: [],
  showInfoPanel: false,
  showQuotePanel: false,
  loadingProgress: 0,
  isModelLoaded: false,

  setSelectedHotspot: (hotspot) => set({ selectedHotspot: hotspot }),
  setSelectedProduct: (product) => set({ selectedProduct: product }),
  setShowInfoPanel: (show) => set({ showInfoPanel: show }),
  setShowQuotePanel: (show) => set({ showQuotePanel: show }),
  setLoadingProgress: (progress) => set({ loadingProgress: progress }),
  setIsModelLoaded: (loaded) => set({ isModelLoaded: loaded }),

  addToQuote: (productId) => {
    const items = get().quoteItems;
    const existing = items.find((i) => i.productId === productId);
    if (existing) {
      set({
        quoteItems: items.map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i
        ),
      });
    } else {
      set({ quoteItems: [...items, { productId, quantity: 1 }] });
    }
  },

  removeFromQuote: (productId) => {
    set({
      quoteItems: get().quoteItems.filter((i) => i.productId !== productId),
    });
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromQuote(productId);
      return;
    }
    set({
      quoteItems: get().quoteItems.map((i) =>
        i.productId === productId ? { ...i, quantity } : i
      ),
    });
  },

  clearQuote: () => set({ quoteItems: [] }),
}));
