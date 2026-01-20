// ComponentA.jsx
import React from 'react';

function ComponentA({ count, incrementCount }) {
  return (
    <div>
      <h2>Component A</h2>
      <p>Count from Parent: {count}</p>
      <button onClick={incrementCount}>Increment</button>
    </div>
  );
}

export default ComponentA;
