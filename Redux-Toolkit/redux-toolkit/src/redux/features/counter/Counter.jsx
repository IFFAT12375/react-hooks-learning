import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, incrementByAmount, setValue } from './counterSlice';

export function Counter() {
  const count = useSelector((state) => state.counter.value);

  // 4. Get the `dispatch` function to send actions
  const dispatch = useDispatch();

  // Local state for the input field
  const [incrementAmount, setIncrementAmount] = useState('2');

  return (
    <div>
      <div>
        {/* 5. Dispatch actions on button click */}
        <button
          aria-label="Increment value"
          onClick={() => dispatch(increment())}
        >
          +
        </button>
        <span>Count: {count}</span>
        <button
          aria-label="Decrement value"
          onClick={() => dispatch(decrement())}
        >
          -
        </button>
      </div>

      <div>
        <input
          value={incrementAmount}
          onChange={(e) => setIncrementAmount(e.target.value)}
        />
        <button
          onClick={() =>
            // Dispatch the action with the number from the input
            dispatch(incrementByAmount(Number(incrementAmount) || 0))
          }
        >
          Add Amount
        </button>
        <button onClick={() => dispatch(setValue(0))}>
          Reset
        </button>
      </div>
    </div>
  );
}