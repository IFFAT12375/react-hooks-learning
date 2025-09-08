import { createStore } from 'redux';
import rootReducer from './reducers';

// Create store with root reducer
const store = createStore(
  rootReducer,
  // Setup Redux DevTools Extension (safe configuration)
  window.__REDUX_DEVTOOLS_EXTENSION__ ? window.__REDUX_DEVTOOLS_EXTENSION__() : undefined
);

export default store;