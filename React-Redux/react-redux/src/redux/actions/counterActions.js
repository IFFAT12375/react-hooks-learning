// 1. Define Action Types (to avoid typos)
export const INCREMENT = 'INCREMENT';
export const DECREMENT = 'DECREMENT';
export const INCREMENT_BY_AMOUNT = 'INCREMENT_BY_AMOUNT';

// 2. Create Action Creators (functions that return action objects)
export const increment = () => {
  return {
    type: INCREMENT
  };
};

export const decrement = () => {
  return {
    type: DECREMENT
  };
};

export const incrementByAmount = (amount) => {
  return {
    type: INCREMENT_BY_AMOUNT,
    payload: amount
  };
};