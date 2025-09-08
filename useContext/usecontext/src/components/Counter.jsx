import React, { useState } from "react";
import { useCounter } from "../context/context.jsx";

const Counter = () => {
  // 4. Use the useContext Hook to access the context value
  const { count, increment, decrement, incrementByAmount } = useCounter();

  // Local state for the input
  const [amount, setAmount] = useState(2);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Counter: {count}</h2>
      <div>
        <button onClick={decrement}>-</button>
        <button onClick={increment} style={{ margin: "0 10px" }}>
          +
        </button>
      </div>
      <div style={{ marginTop: "20px" }}>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(parseInt(e.target.value) || 0)}
          style={{ marginRight: "10px" }}
        />
        <button onClick={() => incrementByAmount(amount)}>Add Amount</button>
      </div>
    </div>
  );
};

export default Counter;
