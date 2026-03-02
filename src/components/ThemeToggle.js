import React from 'react';
import PropTypes from 'prop-types';

function ThemeToggle({ initialTheme, onThemeChange }) {
    // Available themes (hardcoded to avoid prop issues)
    const themes = {
        light: { name: 'Light', color: '#ffffff' },
        dark: { name: 'Dark', color: '#333333' }
    };

    const [theme, setTheme] = React.useState(initialTheme || 'light');
    const [isTransitioning, setIsTransitioning] = React.useState(false);

    // Apply theme class to body
    React.useEffect(() => {
        document.body.classList.remove('light-theme', 'dark-theme');
        document.body.classList.add(`${theme}-theme`);
        document.body.style.transition = 'background-color 0.3s ease';

        return () => {
            document.body.classList.remove(`${theme}-theme`);
        };
    }, [theme]);

    const toggleTheme = () => {
        setIsTransitioning(true);

        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);

        if (onThemeChange) {
            onThemeChange(newTheme);
        }

        setTimeout(() => {
            setIsTransitioning(false);
        }, 300);
    };

    return (
        <div className={`theme-toggle ${theme}-theme`}>
            <button
                onClick={toggleTheme}
                disabled={isTransitioning}
                className={`theme-toggle-btn ${isTransitioning ? 'transitioning' : ''}`}
            >
                <span className="theme-icon">
                    {theme === 'light' ? '☀️' : '🌙'}
                </span>
                <span className="theme-text">
                    {isTransitioning ? 'Switching...' : `Switch to ${theme === 'light' ? 'Dark' : 'Light'} Theme`}
                </span>
            </button>

            <div className="theme-indicator">
                <span>Current theme: <strong>{theme === 'light' ? 'Light' : 'Dark'}</strong></span>
            </div>
        </div>
    );
}

ThemeToggle.propTypes = {
    initialTheme: PropTypes.string,
    onThemeChange: PropTypes.func
};

ThemeToggle.defaultProps = {
    initialTheme: 'light',
    onThemeChange: (theme) => console.log("Theme changed to:", theme)
};

export default ThemeToggle;