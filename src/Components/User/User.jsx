import React from 'react';
import './User.css'
import { Link } from 'react-router';

const User = ({ user }) => {
    const { id,name, email, website, phone } = user;
    return (
        <div className='user-div'>
            <h3>Name: {name}</h3>
            <p>Email: {email}</p>
            <p>Website: {website}</p>
            <p><small>Phone: {phone}</small></p>
            <Link to={`/users/${id}`}>Show detail</Link>
        </div>
    );
};

export default User;