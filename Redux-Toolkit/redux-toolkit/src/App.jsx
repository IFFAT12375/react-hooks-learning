import "./App.css";
import { Counter } from "./redux/features/counter/Counter.jsx";
import { MathCounter } from "./redux/features/math/MathCounter.jsx";

function App() {
  return (
    <div className="App">
      <h1>Counter Feature</h1>
      <Counter />
      <h1>Math Feature</h1>
      <MathCounter />
    </div>
  );
}

export default App;
