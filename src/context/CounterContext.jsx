import React, { createContext, useState } from "react";

export const CounterContext = createContext();

export const CounterProvider = ({ children }) => {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);

  const tambah = () => {
    setCount(count + 1);
    setHistory([...history, count + 1]);
  };

  const kurang = () => {
    setCount(count - 1);
    setHistory([...history, count - 1]);
  };

  const reset = () => {
    setCount(0);
    setHistory([]);
  };

  return (
    <CounterContext.Provider value={{ count, tambah, kurang, reset, history }}>
      {children}
    </CounterContext.Provider>
  );
};