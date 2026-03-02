import React from 'react';

// BUG 15: Missing destructuring of props
function UserCard(props) {
    // BUG 16: This state is not used anywhere
    const [isHovered, setIsHovered] = React.useState(false);

    // BUG 17: Trying to access undefined properties
    const handleStatusToggle = () => {
        // This should update user status but can't because user is prop
        props.user.active = !props.user.active;
        console.log("Toggled status for:", props.user.name);
    };

    // BUG 18: Missing error checking for missing props
    return (
        <div className={`user-card ${props.user.active ? 'active' : 'inactive'}`}>
            <h3>{props.user.name}</h3>
            <p>Email: {props.user.email}</p>
            <p>Status: {props.user.active ? '✅ Active' : '❌ Inactive'}</p>
            <button onClick={handleStatusToggle}>
                Toggle Status
            </button>
            {/* BUG 19: Missing user ID display */}
        </div>
    );
}

export default UserCard;