 import PropTypes from 'prop-types';
 function UserGreeting(props){

    const welcomeMessage = <h2 className="welcome-message">
                               Welcome{props.username}
                               </h2>

    const loginMessage = <h2 className="login-message">
                          Please log in to continue
                         </h2>


    return(props.isLoggedIn ? welcomeMessage : loginMessage);


 }
 UserGreeting.proptypes ={
    isLoggedIn: PropTypes.bool,
    username: PropTypes.string,
 }

//  UserGreeting.defaultProps ={
//  isLoggedIn: true,
//  username:"Guest",
//   }

 export default UserGreeting

// This code is a React function that displays a greeting.

// If the user is logged in, it shows: Welcome [username].

// If the user is not logged in, it says: Please log in to continue.

// It uses a ternary operator to choose which message to show.

