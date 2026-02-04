// PropsFunctions.jsx
import React from "react";

function Welcome(props) {
  return <h2>Hello, {props.name}!</h2>;
}

function Welcomes(props) {
  return <h2>Hello, {props.age}!</h2>;
}

function Shows() {
  return (
    <div>
      <Welcome name="Ajay" />
      <Welcome name="Thowfeek" />
      <Welcomes age={5+3} />
      {/* <Welcomes name="Thowfeek" />  Single web-page applications... */}
    </div>
  );
}

export default Shows;
