import React, { useState } from 'react';
import { connect } from 'react-redux';
import {
  increment,
  decrement,
  incrementByAmount
} from '../redux/actions/counterActions';

const Counter = ({ count, increment, decrement, incrementByAmount }) => {
  const [amount, setAmount] = useState(2);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Counter: {count}</h2>
      <div>
        <button onClick={decrement}>-</button>
        <button onClick={increment} style={{ margin: '0 10px' }}>+</button>
      </div>
      <div style={{ marginTop: '20px' }}>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(parseInt(e.target.value) || 0)}
          style={{ marginRight: '10px' }}
        />
        <button onClick={() => incrementByAmount(amount)}>
          Add Amount
        </button>
      </div>
    </div>
  );
};

// Map state from Redux store to component props
const mapStateToProps = (state) => {
  return {
    count: state.counter.count
  };
};

// Map action creators to component props
const mapDispatchToProps = {
  increment,
  decrement,
  incrementByAmount
};

// Connect component to Redux store
export default connect(mapStateToProps, mapDispatchToProps)(Counter);