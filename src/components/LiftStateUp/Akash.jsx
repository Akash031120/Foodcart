// ParentComponent.jsx
import React, { useState } from 'react';
import ComponentA from './ComponentA';
import ComponentB from './ComponentB';
import Reset from './Reset'

function ParentComponent() {                                     
  const [count, setCount] = useState(0);

  const incrementCount = () => {
    setCount(prevCount => prevCount + 1);
  };

  const decrementCount = () => {
    setCount(prevCount => prevCount - 1);
  };

  const resetCount = () =>{
    setCount(0);
  };

  return (
    <div>
      <h1>Shared Count: {count}</h1>
      <ComponentA count={count} incrementCount={incrementCount} />
      <ComponentB count={count} decrementCount={decrementCount} />
      <Reset onResetClick={resetCount} />
      
      {/* <Reset count={count} resetCount={Reset} /> */}

       
    </div>
  );
}

export default ParentComponent;