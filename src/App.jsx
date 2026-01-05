import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Food from './Food.jsx'
import Card from './Card.jsx'
import Button from './Button.jsx'
import Student from './Student.jsx' //one from only props
import UserGreeting from './UserGreeting.jsx'
import List from './List.jsx'
import Clickevents from './clickevents.jsx'
import ProfilePicture from './ProfilePicture.jsx'
import MyComponent from './MyComponent.jsx'
import Counter from './Counter.jsx'
import OnchangeMyComponent from './OnchangeMyComponent.jsx'
import ColorPicker from './ColorPicker.jsx'
import UserList from './UserList.jsx'
import ToDoList from './ToDoList.jsx'

function App() {

  const fruits=[{id:"1",name:"banana", calories:95},
                   {id:"2",name:"grapes", calories:45},];

  const vegetables=[{id:"3",name:"potato", calories:100},
                    {id:"4",name:"celery",  calories:20}
  ];


  return(
    <>
    <Header/>
    <Food/>
    <Footer/>
    <Card/>
    <Button/>
    <Student name="Spongebob" age={30}  isStudent={true}/>
    <Student name="Manasbi"   age={21}  isStudent={false}/>
     <Student/>
     <UserGreeting isLoggedIn={true} username="ManasbiCode"/>
     {fruits.length > 0 &&<List items={fruits} category="Fruits"/>}
     {vegetables.length > 0 &&<List items={vegetables} category="Vegetables"/>}
     <Clickevents />
     <ProfilePicture/>
     <MyComponent/>
     <Counter/>
     <OnchangeMyComponent/>
     <ColorPicker/>
      {/* array.js */}
     <UserList/>
     <ToDoList/>
     </>
  );
}

export default App
