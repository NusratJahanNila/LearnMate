import React from 'react';
import { Link, NavLink } from 'react-router';
import logoImg from '../assets/logo.png'
const Navbar = () => {
    const links=<>
        <li><NavLink className={({isActive})=>isActive && 'underline text-green-700 font-bold'} to='/'>Home</NavLink></li>
        <li><NavLink className={({isActive})=>isActive && 'underline text-green-700 font-bold'} to='/profilLink'>My Profile</NavLink></li>
    </>
    return (
        <div className="navbar  max-w-11/12 mx-auto">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                       {links}
                    </ul>
                </div>
                <Link><img src={logoImg} alt="logo" className='w-15 ' /></Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}
                </ul>
            </div>
            <div className="navbar-end flex gap-2">
                <img src={logoImg} alt="user" className='w-10 h-10 rounded-[100%] border'/>
                <Link to='/auth/login' className="btn bg-[#3bb143] text-white">Login</Link>
                <Link to='/auth/register' className="btn bg-[#3bb143] text-white">Register </Link>
            </div>
        </div>
    );
};

export default Navbar;