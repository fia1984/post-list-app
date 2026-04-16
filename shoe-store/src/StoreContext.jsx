// StoreContext.jsx
import { createContext, useContext, useReducer, useMemo } from "react";

const StoreContext = createContext(null);

// ✅ GLOBAL REDUCER (global state rules)
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const found = state.items.find((x) => x.id === action.payload.id);
      const items = found
        ? state.items.map((x) =>
            x.id === action.payload.id ? { ...x, qty: x.qty + 1 } : x
          )
        : [...state.items, { ...action.payload, qty: 1 }];
      return { ...state, items };
    }

    case "REMOVE": {
      return { ...state, items: state.items.filter((x) => x.id !== action.payload) };
    }

    case "CLEAR":
      return { ...state, items: [] };

    default:
      return state;
  }
}

const initialState = { items: [] };

export function StoreProvider({ children }) {
  // ✅ GLOBAL STATE (one shared box)
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // ✅ actions (nice wrappers)
  const addToCart = (product) => dispatch({ type: "ADD", payload: product });
  const removeFromCart = (id) => dispatch({ type: "REMOVE", payload: id });
  const clearCart = () => dispatch({ type: "CLEAR" });

  const totalQty = state.items.reduce((sum, x) => sum + x.qty, 0);

  const value = useMemo(
    () => ({ state, addToCart, removeFromCart, clearCart, totalQty }),
    [state, totalQty]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}