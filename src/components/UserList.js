import React from 'react';
import UserCard from './UserCard';
import PropTypes from 'prop-types';

function UserList({ users, onUserAdd, onUserUpdate }) {
    const [filter, setFilter] = React.useState('all');

    // Function to filter users based on selected filter
    const getFilteredUsers = () => {
        // Safely check if users exists
        if (!users || !Array.isArray(users)) {
            return [];
        }

        if (filter === 'active') {
            return users.filter(user => user && user.active === true);
        } else if (filter === 'inactive') {
            return users.filter(user => user && user.active === false);
        }
        return users;
    };

    // Handle status change from UserCard
    const handleStatusChange = (updatedUser) => {
        if (onUserUpdate) {
            onUserUpdate(updatedUser);
        }
    };

    // Get filtered users
    const filteredUsers = getFilteredUsers();

    // Safe check for users count
    const userCount = users && Array.isArray(users) ? users.length : 0;

    return (
        <div className="user-list">
            <h2>User List {userCount > 0 ? `(${userCount} users)` : '(No users)'}</h2>

            {/* Filter select with onChange handler */}
            <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                aria-label="Filter users by status"
            >
                <option value="all">All Users</option>
                <option value="active">Active Users</option>
                <option value="inactive">Inactive Users</option>
            </select>

            <button onClick={onUserAdd} className="add-user-btn">
                Add New User
            </button>

            <div className="users-container">
                {/* Show message if no users match filter */}
                {filteredUsers.length === 0 ? (
                    <p className="no-users-message">No users match the selected filter</p>
                ) : (
                    // Map through filtered users
                    filteredUsers.map(user => (
                        <UserCard
                            key={user.id}
                            user={user}
                            onStatusChange={handleStatusChange}
                        />
                    ))
                )}
            </div>
        </div>
    );
}

// PropTypes for better debugging and type checking
UserList.propTypes = {
    users: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.number.isRequired,
            name: PropTypes.string.isRequired,
            email: PropTypes.string.isRequired,
            active: PropTypes.bool.isRequired
        })
    ),
    onUserAdd: PropTypes.func.isRequired,
    onUserUpdate: PropTypes.func.isRequired
};

// Default props in case something is missing
UserList.defaultProps = {
    users: [],
    onUserAdd: () => console.log('Add user function not provided'),
    onUserUpdate: () => console.log('Update user function not provided')
};

export default UserList;