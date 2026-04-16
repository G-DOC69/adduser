import React from 'react';
import Card from "./Card.jsx";
import Button from "./Button.jsx";
import classes from "./ErrorModal.module.css"

const ErrorModal = (props) => {
    return (
        <div>
            <div className={classes.backdrop}/>
            <Card className={classes.modal}>
                <header className={classes.header}>
                    <h2>
                        {props.error}
                    </h2>
                </header>
                <main className={classes.content}>
                    <p>
                        {props.message }
                    </p>
                </main>
                <footer className={classes.actions}>
                    <Button onClick={props.onClose}>
                        OK
                    </Button>
                </footer>
            </Card>
        </div>
    );
};

export default ErrorModal;