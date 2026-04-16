import React , {useState} from 'react';
import classes from './UserList.module.css';
import ConfirmModal from "./ui/ConfirmModal.jsx";

const UserList = (props) => {
    const [selectedIndex, setSelectedIndex] = useState(null);
    const confirmDeleteHandler = () => {
        props.onDelete(selectedIndex);
        setSelectedIndex(null);
    };

    const cancelDeleteHandler = () => {
        setSelectedIndex(null);
    };
    return (
        <div className={classes.users}>
            <ul>
                {props.users.map((user, index) => (
                    <li key={index}>
                        {user.name} {user.age} years
                        <button onClick={ () => setSelectedIndex ( index ) }>
                            Delete
                        </button>
                    </li>
                ) ) }
                {selectedIndex !== null && (
                    <ConfirmModal
                        onConfirm={confirmDeleteHandler}
                        onCancel={cancelDeleteHandler}
                    />
                )}
            </ul>
        </div>
    );
};

export default UserList;