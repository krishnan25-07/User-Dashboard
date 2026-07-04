import React from "react";
import "../styles/UserCard.css";

function UserCard(props){
    return (
        <div className="user-card">
            <h2><b>{props.user.name}</b></h2>
            <p>📧Email: {props.user.email}</p>
            <p>🏢Company: {props.user.company.name}</p>
        </div>
    );
}

export default React.memo(UserCard);