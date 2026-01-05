//click event = An interaction when a user clicks on a specific element.
// We can respond to clicks by passing a callback to the onClick event handler.

function Clickevents() { //react functional component called clickevents.
  // Corrected handler name and property
  const handleClick = (e) => {
    e.target.textContent = "OUCH!";
  }; //function called handleclick
//    e is the event object, which gives info about the click.
// e.target means the button that was clicked.
//e.target.textContent = "OUCH!" changes the button's text to "OUCH!"

  return (
    <button onClick={handleClick}>Check Me</button>
  );//when the button is clicked,run the handleclick function
  // ondouble click we have to click double and it gives result ouch
}

export default Clickevents;






//     let count = 0;

//     const hanldeclick = (name) =>{
//         if(count <3){
//             count++;
//             console.log(`${name} you clicked me ${count} time/s`);
//         }
//         else{
//             console.log(`${name} stop clicking me!`);
//         }
//     };

//     // const handleclick = () => console.log("OUCH");
//     // const handleclick2 = (name) => console.log(`${name} stop clicking me `);




//     return(<button onClick={() => hanldeclick ("Manasbi")} >Check Me </button>)




