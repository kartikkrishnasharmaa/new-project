import React, { useState, useEffect } from 'react';


function UserList() {
  const [users, setUsers] = useState([]);


  // useEffect to fetch data once when component mounts
  useEffect(() => {
    // Fetch dummy users from JSONPlaceholder API
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => setUsers(data))
      .catch(error => console.log('Error fetching users:', error));
  }, []); // Empty array = run only once on mount


  return (
    <div style={{ padding: '20px' }}>
      <h2>User List</h2>


      {users.length === 0 ? 
      
      (
        <p>No users found.</p>
      ) : 
      (
        <ul>
          {users.map(user => (
            <li key={user.id}>{user.name} - Email is {user.email}</li>
          ))}
        </ul>
      )}
    </div>
  );
}


export default UserList;
