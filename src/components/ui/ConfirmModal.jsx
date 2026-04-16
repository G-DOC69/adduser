import React from 'react';
import Card from "./Card.jsx";
import Button from "./Button.jsx";
import classes from "./ErrorModal.module.css";

const ConfirmModal = (props) => {
    return (
        <div>
            <div className={classes.backdrop} onClick={props.onCancel}/>
            <Card className={classes.modal}>
                <header className={classes.header}>
                    <h2>Confirmation</h2>
                </header>
                <main className={classes.content}>
                    <p>Are you sure you want to delete this user?</p>
                </main>
                <footer className={classes.actions}>
                    <Button onClick={props.onConfirm}>Yes</Button>
                    <Button onClick={props.onCancel}>No</Button>
                </footer>
            </Card>
        </div>
    );
};

export default ConfirmModal;