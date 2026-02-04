const name = "Akash";
const age = 20;
export function Applications() {      // Named export: import { Application } from "./App.jsx";
  return (
    <div style={{ backgroundColor: "white", color: "black" }}>
      <h1>my name is {name}</h1>
      <h1>{age}</h1>
    </div>
  );
}
