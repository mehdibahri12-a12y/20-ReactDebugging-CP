import React from 'react';
import './App.css';
import UserList from './components/UserList';
import Counter from './components/Counter';
import ThemeToggle from './components/ThemeToggle';

function App() {
  const [users, setUsers] = React.useState([
    { id: 1, name: "John Doe", email: "john@example.com", active: true },
    { id: 2, name: "Jane Smith", email: "jane@example.com", active: false },
    { id: 3, name: "Bob Johnson", email: "bob@example.com", active: true }
  ]);

  const addUser = () => {
    const newUser = {
      id: users.length + 1,
      name: "New User",
      email: "new@example.com",
      active: false
    };
    setUsers([...users, newUser]);
  };

  const updateUserStatus = (updatedUser) => {
    const updatedUsers = users.map(user =>
      user.id === updatedUser.id ? updatedUser : user
    );
    setUsers(updatedUsers);
  };

  return (
    <div className="App">
      <ThemeToggle
        initialTheme="light"
        onThemeChange={(theme) => {
          console.log('Theme changed in App:', theme);
        }}
      />

      <header className="App-header">
        <h1>User Dashboard</h1>

        <Counter startingValue={10} />

        <UserList
          users={users}
          onUserAdd={addUser}
          onUserUpdate={updateUserStatus}
        />

        <button onClick={addUser} className="global-add-btn">
          Add User Globally
        </button>
      </header>
    </div>
  );
}

export default App;