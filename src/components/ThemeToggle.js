import React from 'react';

// BUG 22: This component expects a prop but doesn't check if it's provided
function ThemeToggle({ initialTheme, onThemeChange }) {
    const [theme, setTheme] = React.useState(initialTheme || 'light');

    // BUG 23: This effect runs on every render unnecessarily
    React.useEffect(() => {
        document.body.className = theme + '-theme';
        console.log("Theme changed to:", theme);
    });

    // BUG 24: onThemeChange might be undefined, causing error
    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        onThemeChange(newTheme); // This will error if onThemeChange is undefined
    };

    return (
        <div className="theme-toggle">
            <button onClick={toggleTheme}>
                Switch to {theme === 'light' ? 'dark' : 'light'} theme
            </button>
        </div>
    );
}

export default ThemeToggle;