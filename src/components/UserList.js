import React from 'react';
import UserCard from './UserCard';
// Add prop types for better debugging
import PropTypes from 'prop-types';

// BUG 8: Missing prop validation or default props
function UserList({ users, onUserAdd }) {
    // BUG 9: This state is declared but never updated
    const [filter, setFilter] = React.useState('all');

    const getFilteredUsers = () => {
        if (filter === 'active') {
            return users.filter(user => user.active === true);
        } else if (filter === 'inactive') {
            return users.filter(user => user.active === false);
        }
        return users;
    };

    // BUG 10: This function is defined but never called
    const filterUsers = () => {
        if (filter === 'active') {
            return users.filter(user => user.active === true);
        } else if (filter === 'inactive') {
            return users.filter(user => user.active === false);
        }
        return users;
    };

    // BUG 11: Trying to access users.length but users might be undefined
    return (
        <div className="user-list">
            <h2>User List ({users.length} users)</h2>

            {/* BUG 12: Missing onChange handler for select */}
            <select value={filter}>
                <option value="all">All Users</option>
                <option value="active">Active Users</option>
                <option value="inactive">Inactive Users</option>
            </select>

            <button onClick={onUserAdd} className="add-user-btn">
                Add New User
            </button>

            <div className="users-container">
                {/* BUG 13: Not using filtered users */}
                {users.map(user => (
                    <UserCard
                        key={user.id}
                        user={user}
                    // BUG 14: Missing required props
                    />
                ))}
            </div>
        </div>
    );
}

UserList.propTypes = {
    users: PropTypes.array.isRequired,
    onUserAdd: PropTypes.func.isRequired
};

export default UserList;