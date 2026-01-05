
import React from 'react';  //This imports React so we can use JSX (which looks like HTML inside JavaScript).

import profileImage from './assets/profile.jpg'; // Ensure this path is correct 
// This imports an image named profile.jpg from the assets folder (relative to this file). 
// You can use this image like a regular variable now.


function ProfilePicture() {
  const handleClick = (e) => e.target.style.display="none"; //2
  //This function will run when the image is clicked.
// 1 console.log("OUCH!") will show that message in the browser's console.

  return (
    <img 
      onClick={(e)=>{handleClick(e)}} //2
      src={profileImage} 
      alt="Profile Picture" 
      style={{ cursor: 'pointer', width: '150px', borderRadius: '50%' }} 
    />
  );
}

// This returns an image element (<img>).
// 1 onClick={handleClick}: When the image is clicked, it runs the handleClick() function.
// src={profileImage}: Sets the source of the image to the imported file.
// alt="Profile Picture": This is a text description for screen readers or if the image doesn't load.
// style={...}: Inline styles:
// cursor: 'pointer': Makes the cursor look like a hand when you hover.
// width: '150px': Makes the image 150 pixels wide.
// borderRadius: '50%': Makes the image round (like a circle).

export default ProfilePicture;
