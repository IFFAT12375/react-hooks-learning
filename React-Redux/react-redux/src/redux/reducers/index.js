import { combineReducers } from 'redux';
import counterReducer from './counterReducer';

// Combine all reducers (even if we only have one)
const rootReducer = combineReducers({
  counter: counterReducer
});

export default rootReducer;