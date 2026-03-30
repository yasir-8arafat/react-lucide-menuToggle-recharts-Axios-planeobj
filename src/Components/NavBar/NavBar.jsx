import React, { useState } from 'react';
import NavLink from './NavLink/NavLink';
import { Menu, X } from 'lucide-react';

const navigation = [
    {
        id: 1,
        name: "Home",
        href: "/home",
        anchor: "Home Page"
    },
    {
        id: 2,
        name: "About",
        href: "/about",
        anchor: "Learn About Us"
    },
    {
        id: 3,
        name: "Services",
        href: "/services",
        anchor: "Our Services"
    },
    {
        id: 4,
        name: "Contact",
        href: "/contact",
        anchor: "Get in Touch"
    }
];

const links = navigation.map(route => <NavLink key={route.id} route={route}></NavLink>);

const NavBar = () => {

    const [menu, setMenu] = useState(false);

    return (
        <div className='shadow-sm'>
            <nav className='flex items-center justify-between container mx-auto'>
                <div className='flex items-center gap-2'>
                    <div onClick={() => setMenu(!menu)} className='lg:hidden'>
                        {
                            menu ? <X></X> : <Menu></Menu>
                        }
                    </div>
                    <ul className={`lg:hidden absolute shadow-sm bg-gray-200 rounded-xl p-3 duration-1000 ${menu ? 'top-12' : '-top-80'}`}>
                        {
                            links
                        }
                    </ul>
                    <h1 className='text-4xl font-bold text-gray-700'>Valo<span className='text-amber-500 text-5xl'>B</span>asha</h1>
                </div>
                <ul className='hidden lg:flex items-center gap-5'>
                    {
                        links
                    }
                </ul>
                <button className="btn">LogIn Now</button>
            </nav>
        </div>
    );
};

export default NavBar;