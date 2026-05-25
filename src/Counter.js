import React, { useState } from "react";

function Counter({ initialValue, step }) {
  const [value, setValue] = useState(initialValue);

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>{value}</h2>

      <button onClick={() => setValue(value + step)}>+ {step}</button>
      <button onClick={() => setValue(value - step)}>- {step}</button>
    </div>
  );
}

export default Counter;