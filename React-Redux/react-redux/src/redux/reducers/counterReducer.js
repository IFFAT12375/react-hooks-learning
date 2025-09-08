import {
  INCREMENT,
  DECREMENT,
  INCREMENT_BY_AMOUNT
} from '../actions/counterActions';

// Define initial state
const initialState = {
  count: 0
};

// Create reducer (must handle immutability manually)
const counterReducer = (state = initialState, action) => {
  switch (action.type) {
    case INCREMENT:
      return {
        ...state,
        count: state.count + 1
      };
    case DECREMENT:
      return {
        ...state,
        count: state.count - 1
      };
    case INCREMENT_BY_AMOUNT:
      return {
        ...state,
        count: state.count + action.payload
      };
    default:
      return state;
  }
};

export default counterReducer;