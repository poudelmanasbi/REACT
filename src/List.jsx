   
   function List(props){

    const category = props.category
    const itemList = props.items;

    const listItems = itemList.map(item => <li key={item.id}>
                                            {item.name}: &nbsp;
                                            <b>{item.calories}</b></li>);

    // const fruits=[{id:"1",name:"banana", calories:95},
                //    {id:"2",name:"grapes", calories:45},];

    // return(fruits);

    // fruits.sort();

    // fruits.sort((a,b) => a.name.localeCompare(b.name)) //ALPHABETICAL
    // fruits.sort((a,b) => b.name.localeCompare(a.name)) // REVERSE ALPHABETICAL
    //  fruits.sort((a,b) => a.calories -b.calories); //Numeric
    //   fruits.sort((a,b) => b.calories - a.calories); //ALPHABETICAL

    // const lowCalFruits = fruits.filter(fruit => fruit.calories <90);
    //  const highCalFruits = fruits.filter(fruit => fruit.calories >=90);

    // const listItems = highCalFruits.map(highCalFruit => <li key={highCalFruit.id}>
                                                // {highCalFruit.name}; &nbsp;
                                                // <b>{highCalFruit.calories}</b></li>);

    return( <>
      <h3 className="list-category">{category}</h3>
      <ol className="list-items">{listItems}</ol>
       </>)    

    }
   export default List