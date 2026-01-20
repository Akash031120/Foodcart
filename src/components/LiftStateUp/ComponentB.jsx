// ComponentB.jsx
import React from 'react';

function ComponentB({ count, decrementCount }) {
  return (
    <div>
      <h2>Component B</h2>
      <p>Count from Parent: {count}</p>
      <button onClick={decrementCount}>Decrement</button>
    </div>
  );
}

export default ComponentB;