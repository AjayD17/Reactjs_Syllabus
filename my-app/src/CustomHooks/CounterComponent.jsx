// CounterComponent.jsx
import useCountering from "./CounterHook";

function Appsss() {
  const { count, increment, decrement, reset } = useCountering(5);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={increment}>➕ Increment</button>
      <button onClick={decrement}>➖ Decrement</button>
      <button onClick={reset}>🔄 Reset</button>
    </div>
  );
}

export default Appsss;
