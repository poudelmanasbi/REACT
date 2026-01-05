// onChange = event handler used primarily with free elements
//            ex. <input>, <textarea> ,<select>, <radius>
//            Triggers a function every time the value of the input changes


import React, { useState } from 'react';

function OnchangeMyComponent() {
  const [name, setName] = useState("");
  const[quantity,setQuantity]= useState(1);
  const[comment,setComment]= useState("");
  const[payment,setPayment]= useState("");
  const[shipping,setShipping] = useState("");


  function handleNameChange(event) {
    setName(event.target.value);
  }
  //This function runs whenever the user types in the name input.
// It takes the text (event.target.value) and updates the name state.
// Note: event.target.value is always a string, even for numbers — so quantity here will be a string unless you convert it to a number using parseInt() or Number() if needed later.


  function handleQuantityChange(event) {
    setQuantity(event.target.value);
  }

  function handleCommentChange(event) {
    setComment(event.target.value);
  }

  function handlePaymentChange(event) {
    setPayment(event.target.value);
  }

  function handleShippingChange(event) {
    setShipping(event.target.value);
  }

  return (
    <div>
      <input value={name} onChange={handleNameChange} />
      <p>Your name is: {name}</p> {/* Optional: Show the result */}


      <input value={quantity} onChange={handleQuantityChange} type="number"></input>
       <p> Quantity: {quantity}</p>


       <textarea value ={comment} onChange={handleCommentChange}
       placeholder="Enter delivery instructions"/>
       <p>  Comment :{comment}</p>

       <select value ={payment} onChange={handlePaymentChange}>
        <option value="">Select an option</option>
        <option value="Visa">Visa</option>
        <option value="Country">Country</option>

       </select>
       <p>Payment:{payment}</p>

       <label>
        <input type="radio" value="Pick Up"
        checked={shipping === "Pick Up"}
        onChange={handleShippingChange}/>
        Pick Up
       </label><br></br>

        <label>
          <input type="radio" value="Delivery"
        checked={shipping === "Delivery"}
        onChange={handleShippingChange}/>
        Delivery
       </label>
       <p>Shipping:{shipping}</p>
        
    </div>
  );
}

//The first <input /> is a text box. Whatever the user types gets saved in name and shown in <p>Your name is: {name}</p>.

//The second <input type="number" /> is for numbers. It saves the number into quantity, and displays it.

export default OnchangeMyComponent;
