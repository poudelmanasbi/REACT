import React, { useState } from 'react';
// React: The main React library is imported to enable use of JSX and components.
// useState: A React Hook used to add state to a functional component.



function UserList() {
  const [users, setUsers] = useState([
    { id: 1, name: "Ram", age: 21 },
    { id: 2, name: "Shyam", age: 22 },
  ]);

  // users: A state variable holding an array of user objects.
  // setUsers: A function to update the users state.
  // useState(...): Initializes the state with two users: Ram and Shyam.



  const updateAge = () => {
    setUsers(users.map(user =>
      user.id === 2 ? { ...user, age: 25 } : user
    ));
  };


//   This function updates Shyam's age to 25.
// users.map(...): Loops through all users.
// If user.id === 2 (i.e., Shyam), a new user object is created with all original properties (...user), except age is changed to 25.
// If the user is not Shyam, the original user object is returned unchanged.
// setUsers(...): Updates the state with the modified list.



  return (
    <div>
      <h3>User List:</h3>
      {users.map(user => (
        <p key={user.id}>{user.name} - {user.age} years</p>
      ))}
      <button onClick={updateAge}>Update Shyam's Age</button>
    </div>
  );
}


{/* <div>: Container for the component's UI.

<h3>: Heading.

users.map(...): Renders a <p> for each user with their name and age.

key={user.id}: Required by React for efficient rendering when looping.

<button onClick={updateAge}>: Button that, when clicked, runs the updateAge function to change Shyam's age.
 */}










export default UserList;


// 1  How do you find and update a specific object in an array?

// answer: They may ask you to update an object where a certain property (like id) matches a value.

// 2 What is the difference between mutating and non-mutating updates?

// Example: Using .map() (non-mutating) vs. modifying the original array directly.

// 3 How do you ensure immutability when updating an array of objects?

// Especially common in React or functional programming contexts.

//  4 How would you add, remove, or replace an object in an array?

// This tests your array manipulation skills.

// 🔹 Practical Coding Tasks
// You may be given a coding challenge like:

// 1. Update a property of an object in an array:
// const users = [
//   { id: 1, name: "Alice" },
//   { id: 2, name: "Bob" }
// ];

// // Change Bob's name to "Robert"
// const updatedUsers = users.map(user =>
//   user.id === 2 ? { ...user, name: "Robert" } : user
// );

// 2. Remove an object based on condition:
// const result = users.filter(user => user.id !== 2);

// 3. Add a new object:
// const newUser = { id: 3, name: "Charlie" };
// const result = [...users, newUser];

// 4. Deep update (nested properties):

// If an object has nested objects:
// const users = [
//   { id: 1, name: "Alice", address: { city: "New York" } }
// ];

// Update city to "Boston":
// const updated = users.map(user =>
//   user.id === 1 ? {
//     ...user,
//     address: { ...user.address, city: "Boston" }
//   } : user
// );

//  Key Differences Summary
// Feature	Updating Arrays	             Updating Array of Objects
// Data Type	Primitives (e.g., [1, 2])	 Objects (e.g., [{id: 1, name: "A"}])
// Update Complexity	Simple	           More complex (need to match object keys)
// Common Operations	Replace value,      add/remove	Find by key, merge object, deep update
// Immutability Handling	Easy	          Requires spreading ({...obj})




