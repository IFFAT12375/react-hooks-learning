import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { divide, setValue } from './mathSlice';

export function MathCounter() {
  const value = useSelector((state) => state.math.value); // math from the store 
  const dispatch = useDispatch();

  const [inputValue, setInputValue] = useState('2');

  return (
    <div>
      <div>
        <span>Math Value: {value}</span>
      </div>
      <div>
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={() => dispatch(divide(Number(inputValue) || 1))}>
          Divide
        </button>
        <button onClick={() => dispatch(setValue(0))}>
          Reset
        </button>
      </div>
    </div>
  );
}