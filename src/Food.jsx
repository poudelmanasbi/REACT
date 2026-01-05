
function Food(){

    const food1 = "Orange";
    const food2 = "Mango";
    
    return(
        <ul>
            <li>Apple</li>
            <li>{food1}</li>
            <li>{food2.toUpperCase()}</li>
            {/* to demonstrate that we can use javascript function  */}
        </ul>
    )

}
export default Food