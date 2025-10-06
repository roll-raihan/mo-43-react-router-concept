import React from 'react';
import './User.css'

const User = ({ user }) => {
    const { name, email, website, phone } = user;
    return (
        <div className='user-div'>
            <h3>Name: {name}</h3>
            <p>Email: {email}</p>
            <p>Website: {website}</p>
            <p><small>Phone: {phone}</small></p>
        </div>
    );
};

export default User;