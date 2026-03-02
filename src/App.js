import React from 'react';
import './App.css';
import UserList from './components/UserList';
import Counter from './components/Counter';
import ThemeToggle from './components/ThemeToggle';

function App() {
  // BUG 1: This state is declared but never used
  const [appTitle, setAppTitle] = React.useState("User Dashboard");

  // BUG 2: Missing state for users array
  const users = [
    { id: 1, name: "John Doe", email: "john@example.com", active: true },
    { id: 2, name: "Jane Smith", email: "jane@example.com", active: false },
    { id: 3, name: "Bob Johnson", email: "bob@example.com", active: true }
  ];

  // BUG 3: This function tries to update users but users is not state
  const addUser = () => {
    const newUser = {
      id: users.length + 1,
      name: "New User",
      email: "new@example.com",
      active: false
    };
    users.push(newUser);
    console.log("User added:", users);
  };

  return (
    <div className="App">
      {/* BUG 4: ThemeToggle is missing required prop */}
      <ThemeToggle
        initialTheme="light"
        onThemeChange={(theme) => console.log('Theme:', theme)}
      />

      <header className="App-header">
        <h1>{appTitle}</h1>

        {/* BUG 5: Counter component has incorrect prop name */}
        <Counter initialValue={10} />

        {/* BUG 6: UserList receives users but doesn't handle updates properly */}
        <UserList users={users} onUserAdd={addUser} />

        {/* BUG 7: This button is outside UserList but tries to use the same addUser function */}
        <button onClick={addUser} className="global-add-btn">
          Add User Globally
        </button>
      </header>
    </div>
  );
}

export default App;