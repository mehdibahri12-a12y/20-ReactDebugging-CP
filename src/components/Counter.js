import React from 'react';

function Counter({ startingValue }) {
    // BUG 20: Using prop as initial state but not updating when prop changes
    const [count, setCount] = React.useState(startingValue);

    // BUG 21: Missing cleanup in useEffect
    React.useEffect(() => {
        const timer = setInterval(() => {
            setCount(c => c + 1);
            console.log("Counter incremented:", count);
        }, 1000);

        // Missing cleanup function!
    }, []);

    return (
        <div className="counter">
            <h2>Counter: {count}</h2>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(count - 1)}>Decrement</button>
            <button onClick={() => setCount(startingValue)}>Reset</button>
        </div>
    );
}

export default Counter;