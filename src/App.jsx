
import './App.css'
import AddUser from "./components/AddUser.jsx";
import UserList from "./components/UserList.jsx";
import {useState} from "react";

function App() {
  const [users, setUsers] = useState([]);

  const addUserHandler = (userInfo) => {
     setUsers((prevUsers) => [...prevUsers, userInfo]);
  }
  const deleteUserHandler = (index) => {
     setUsers((prevUsers) => prevUsers.filter((_, i) => i !== index));
  };
  return (
    <>
      <AddUser onAdd={addUserHandler} />
        <UserList users={users} onDelete={deleteUserHandler} />
    </>
  )
}

export default App
