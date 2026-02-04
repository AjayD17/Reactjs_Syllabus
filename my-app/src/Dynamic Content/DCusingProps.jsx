import React from "react";

function Welcome(props) {
  return <h1>Hello, {props.name}! 👋</h1>;
}

function App() {
  return (
    <div>
      <Welcome name="Ajay" />
      <Welcome name="Thowfeek" />
      <Welcome name="Revathi" />
    </div>
  );
}

export default App;
