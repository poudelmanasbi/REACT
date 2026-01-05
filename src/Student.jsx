// import PropTypes from 'prop-types' // prop-types

// //  prop from this
// function Student (props){
//     return(
    
//        <div className="student">
//         <p>Name:{props.name}</p>
//         <p>Age: {props.age}</p>
//         <p>student: {props.isStudent ? "Yes" : "No"}</p>
//     </div>
// );
// //to this 

// //  Prop types from this
// }

// Student.propTypes ={
// name:PropTypes.string,
// age:PropTypes.number,
// isStudent:PropTypes.boolean,
// }
// //to this


//default prop// from this
function Student ({ name = "guest", age = "0", isStudent = false }) {

return(
    
       <div className="student">
        <p>Name:{name}</p>
        <p>Age: .{age}</p>
        <p>Student: {isStudent ? "Yes" : "No"}</p>
    </div>
);
}
//to this


export default Student

