import React from 'react';

const NavLink = ({ route }) => {
    return (
        <li className='text-xl font-semibold text-gray-500 menu hover:bg-lime-50'><a href={route.href}>{route.name}</a></li>
    );
};

export default NavLink;