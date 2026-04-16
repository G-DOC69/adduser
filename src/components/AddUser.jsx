import React , {useState} from 'react';
import classes from './AddUser.module.css';
import Card from "./ui/Card.jsx";
import Button from "./ui/Button.jsx";
import ErrorModal from "./ui/ErrorModal.jsx";

const AddUser = (props) => {
    const [username, setUsername] = useState(``);
    const [age, setAge] = useState('');
    const [error, setError] = useState(null);
    const usernameChangeHandler= (e)=>{
        setUsername(e.target.value);
    };
    const userAgeHandler = (e) => {
        setAge(e.target.value);
    };
    const submitHandler = (e)=>{
        e.preventDefault();
        if (username.trim() === ""){
            setError({
                type:"Empty",
                message:"Please enter username",
            });
            return;
        }
        if (+age < 5){
            setError({
                type:"Age Restriction",
                message:"Please enter age more than 4",
            });
            return;
        }
        props.onAdd({
            name:username,
            age:age,
        })
        setUsername("")
        setAge("")
    };
    const closeModal = () => {
        setError(null);
    }
    return (
        <div>
        <Card className={classes.input}>
            <form onSubmit={submitHandler}>
                <label htmlFor={`name`}>User name</label>
                <input id={`name`} type="text" onChange={usernameChangeHandler} value={username} />
                <label htmlFor={`age`}>Age</label>
                <input id={`age`} type="number" onChange={userAgeHandler} value={age} />
                <Button type='submit'>Add user</Button>
            </form>
        </Card>
            {error && <ErrorModal error={error.type} message = {error.message} onClose={closeModal}/>}
        </div>
)
}

export default AddUser