import React from 'react';
import PropTypes from 'prop-types';

function Counter({ startingValue, minValue, maxValue, onCountChange }) {
    // Initialize state with starting value
    const [count, setCount] = React.useState(startingValue);
    const [isAutoIncrementing, setIsAutoIncrementing] = React.useState(false);

    // Sync count with startingValue prop when it changes
    React.useEffect(() => {
        setCount(startingValue);
    }, [startingValue]);

    // Auto-increment timer with proper cleanup
    React.useEffect(() => {
        let timer = null;

        if (isAutoIncrementing) {
            timer = setInterval(() => {
                setCount(prevCount => {
                    const newCount = prevCount + 1;
                    // Check if we've reached max value
                    if (maxValue !== undefined && newCount > maxValue) {
                        setIsAutoIncrementing(false);
                        return maxValue;
                    }
                    return newCount;
                });
            }, 1000);
        }

        // Cleanup function
        return () => {
            if (timer) {
                clearInterval(timer);
                console.log("Timer cleaned up");
            }
        };
    }, [isAutoIncrementing, maxValue]);

    // Notify parent of count changes
    React.useEffect(() => {
        if (onCountChange) {
            onCountChange(count);
        }
    }, [count, onCountChange]);

    // Increment function with validation
    const increment = () => {
        setCount(prevCount => {
            const newCount = prevCount + 1;
            // Check max value
            if (maxValue !== undefined && newCount > maxValue) {
                return maxValue;
            }
            return newCount;
        });
    };

    // Decrement function with validation
    const decrement = () => {
        setCount(prevCount => {
            const newCount = prevCount - 1;
            // Check min value
            if (minValue !== undefined && newCount < minValue) {
                return minValue;
            }
            return newCount;
        });
    };

    // Reset function
    const reset = () => {
        setCount(startingValue);
        setIsAutoIncrementing(false);
    };

    // Toggle auto-increment
    const toggleAutoIncrement = () => {
        setIsAutoIncrementing(prev => !prev);
    };

    // Check if buttons should be disabled
    const isMaxReached = maxValue !== undefined && count >= maxValue;
    const isMinReached = minValue !== undefined && count <= minValue;

    return (
        <div className="counter">
            <h2>Counter: <span className="count-value">{count}</span></h2>

            <div className="counter-controls">
                <button
                    onClick={decrement}
                    disabled={isMinReached}
                    className={isMinReached ? 'disabled' : ''}
                    aria-label="Decrement counter"
                >
                    - Decrement
                </button>

                <button
                    onClick={increment}
                    disabled={isMaxReached}
                    className={isMaxReached ? 'disabled' : ''}
                    aria-label="Increment counter"
                >
                    + Increment
                </button>

                <button
                    onClick={reset}
                    aria-label="Reset counter"
                >
                    ↻ Reset
                </button>

                <button
                    onClick={toggleAutoIncrement}
                    className={isAutoIncrementing ? 'active' : ''}
                    aria-label="Toggle auto increment"
                    disabled={isMaxReached}
                >
                    {isAutoIncrementing ? '⏸️ Pause' : '▶️ Auto'}
                </button>
            </div>

            {/* Display range information */}
            <div className="counter-info">
                {minValue !== undefined && maxValue !== undefined && (
                    <p className="range-info">
                        Range: {minValue} - {maxValue} |
                        {count === minValue && ' At minimum'}
                        {count === maxValue && ' At maximum'}
                    </p>
                )}

                {/* Show auto-increment status */}
                {isAutoIncrementing && (
                    <p className="auto-status">
                        Auto-incrementing every second...
                    </p>
                )}
            </div>
        </div>
    );
}

// PropTypes for better debugging
Counter.propTypes = {
    startingValue: PropTypes.number,
    minValue: PropTypes.number,
    maxValue: PropTypes.number,
    onCountChange: PropTypes.func
};

// Default props
Counter.defaultProps = {
    startingValue: 0,
    minValue: undefined,
    maxValue: undefined,
    onCountChange: null
};

export default Counter;