import React from 'react';
import { useLoaderData } from 'react-router';

const UserDetails = () => {

    const user = useLoaderData();
    // console.log(user);
    const { username } = user;
    return (
        <div>
            <h3>User Details here</h3>
            <p>{username}</p>
        </div>
    );
};

export default UserDetails;