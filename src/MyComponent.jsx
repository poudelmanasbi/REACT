// React hook = Special function that allows functional components
//               to use React features without writing class components(React v16.8)
//               (useState,useEffect,useContext,useReducer,useCallback,and more...)

//useState() = A React hook that allows the creation of a stateful variable
//             AND a setter function to update its value in the Virtual DOM
//    [name,setName]  

    import React, { useState } from 'react';

function MyComponent() {
  const [name, setName] = useState("Guest");
  const [age, setAge]  =  useState(10); 
  const [age1,setAge1]= useState(10);
  const[IsEmployed,setIsEmployed] = useState(false);

  const updateName = () => {
    setName("Manasbi");
  };

  const incrementAge = () => {
    setAge(age+1);
  }

  const decrementAge = () =>{
    setAge1(age-2);
  }

  const toggerEmployementStatus = () => {
    setIsEmployed(! IsEmployed );
  }

  return (
    <div>
      <p>Name: {name}</p>
      <button onClick={updateName}>Set Name</button>

     < p>Age: {age}</p>
      <button onClick={incrementAge}>Incremenet Age</button>

      < p>Age: {age1}</p>
      <button onClick={decrementAge}>Decrement Age</button>

      <p>Employed: {IsEmployed ? "Yes" : "No"}</p>
      <button onClick={toggerEmployementStatus}>toggerEmployementStatus</button>

 
    </div>
  );
}

export default MyComponent;
