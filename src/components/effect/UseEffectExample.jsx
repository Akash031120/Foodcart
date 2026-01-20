import React, {useEffect, useState } from 'react';


export default function UseEffectExample() {
    const [count1, setCount1] = useState(0);
    const [count2, setCount2] = useState(0);

    useEffect(() =>{
        console.log('Component Mounted Use Effect 1')
    }, [count1]);

     useEffect(() =>{
        console.log('Component Mounted Use Effect 2')
    }, []);

    function handleIncrement1 () {
        setCount1((prevState) =>{
            return prevState +1;
        });
    }

     function handleIncrement2 () {
        setCount2((prevState) =>{
            return prevState +1;
        });
    }

    return(
    <div>
        <h1> Counter 1: {count1}</h1>
        <button onClick={handleIncrement1}>Button 1</button>
        <br/>
         <h1> Counter 2: {count2}</h1>
        <button onClick={handleIncrement2}>Button 1</button>
        </div>
    )
}