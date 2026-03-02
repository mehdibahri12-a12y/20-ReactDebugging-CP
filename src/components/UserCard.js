import React from 'react';
import PropTypes from 'prop-types';

function UserCard({ user, onStatusChange }) {
    const [isHovered, setIsHovered] = React.useState(false);
    const [isLoading, setIsLoading] = React.useState(false);

    // Safety check - if no user data, show error state
    if (!user) {
        return (
            <div className="user-card error">
                <p>❌ Error: User data is missing</p>
            </div>
        );
    }

    // Handle status toggle with loading state
    const handleStatusToggle = async () => {
        try {
            setIsLoading(true);

            // Create updated user object (don't mutate the original)
            const updatedUser = {
                ...user,
                active: !user.active
            };

            // Simulate API call delay (remove in production)
            await new Promise(resolve => setTimeout(resolve, 500));

            // Call the parent handler if it exists
            if (onStatusChange) {
                onStatusChange(updatedUser);
            } else {
                console.log("Status toggle attempted for:", user.name);
            }
        } catch (error) {
            console.error("Error toggling status:", error);
        } finally {
            setIsLoading(false);
        }
    };

    // Determine card class based on status and hover state
    const cardClass = `user-card ${user.active ? 'active' : 'inactive'} ${isHovered ? 'hovered' : ''} ${isLoading ? 'loading' : ''}`;

    return (
        <div
            className={cardClass}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            data-user-id={user.id}
            data-user-status={user.active ? 'active' : 'inactive'}
        >
            <div className="user-card-header">
                <h3>{user.name}</h3>
                <span className="user-id">#{user.id}</span>
            </div>

            <div className="user-card-body">
                <p className="user-email">
                    <strong>Email:</strong> {user.email || 'No email provided'}
                </p>
                <p className="user-status">
                    <strong>Status:</strong>
                    <span className={`status-badge ${user.active ? 'active' : 'inactive'}`}>
                        {user.active ? '✅ Active' : '❌ Inactive'}
                    </span>
                </p>
            </div>

            <div className="user-card-footer">
                <button
                    onClick={handleStatusToggle}
                    disabled={isLoading}
                    className={`toggle-btn ${isLoading ? 'loading' : ''}`}
                    aria-label={`Toggle status for ${user.name}`}
                >
                    {isLoading ? '⏳ Processing...' : 'Toggle Status'}
                </button>

                {/* Additional user info that might be useful */}
                <p className="user-meta">
                    <small>Member since: {user.joinDate || 'Unknown'}</small>
                </p>
            </div>
        </div>
    );
}

// PropTypes for better debugging
UserCard.propTypes = {
    user: PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        email: PropTypes.string,
        active: PropTypes.bool.isRequired,
        joinDate: PropTypes.string
    }),
    onStatusChange: PropTypes.func
};

// Default props
UserCard.defaultProps = {
    user: null,
    onStatusChange: null
};

export default UserCard;