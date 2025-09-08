import React, { createContext, useState, useContext } from "react";

// 1. Create the Context using the Context API
// This is NOT a hook. createContext is a function from React.
export const CounterContext = createContext();

// 2. Create a Provider Component (Also part of the Context API)
// This component will wrap your app and provide the data.
export const CounterProvider = ({ children }) => {
  // State and functions live here, inside the Provider
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const decrement = () => {
    setCount((prevCount) => prevCount - 1);
  };

  const incrementByAmount = (amount) => {
    setCount((prevCount) => prevCount + amount);
  };

  // The Provider component makes the `value` available to any child component.
  return (
    <CounterContext.Provider
      value={{
        count,
        increment,
        decrement,
        incrementByAmount,
      }}
    >
      {children}
    </CounterContext.Provider>
  );
};

export const useCounter = () => {
  const counterContextValue = useContext(CounterContext);
  return counterContextValue;
};
