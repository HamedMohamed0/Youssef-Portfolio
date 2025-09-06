// lib/ColorContext.js
import { createContext, useContext, useState } from "react";

const ColorContext = createContext();

export function ColorProvider({ children }) {
  const [primary, setPrimary] = useState("#C2E533");
  const [secondary, setSecondary] = useState("#7EB10E");

  return (
    <ColorContext.Provider
      value={{ primary, secondary, setPrimary, setSecondary }}
    >
      {children}
    </ColorContext.Provider>
  );
}

export function useColor() {
  return useContext(ColorContext);
}
// 7f6706
// 817f36