import React, { use, } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from './AuthContext';
import toast from 'react-hot-toast';
import { BounceLoader } from "react-spinners";
const Navbar = () => {

    // AuthContext
    const { user, logout,setUser ,loading} = use(AuthContext);
    // console.log(user);

    // LogOut Function
    const handleLogout = (e) => {
        e.preventDefault();
        // Logout
        logout()
            .then(() => {
                setUser(null)
                toast.success('Logged out successfully!!')
            }).catch((error) => {
                toast.error(error.code)
            });
    }

    // Navlinks
    const links = <>
        <li><NavLink className={({ isActive }) => isActive && 'underline text-blue-900 font-bold'} to='/'>Home</NavLink></li>
        <li><NavLink className={({ isActive }) => isActive && 'underline text-blue-900 font-bold'} to='/profile'>My Profile</NavLink></li>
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
                <Link to='/'><h1 className='md:text-2xl font-bold text-blue-900 hover:text-indigo-700'>Learn<span className='text-indigo-700 hover:text-blue-900'>Mate</span></h1></Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}
                </ul>
            </div>
            <div className="navbar-end ">
                {loading? <BounceLoader color='blue' />:  
                    user ?
                        <div className='flex gap-2'>
                            <div className="">
                                <div className="tooltip tooltip-bottom">
                                    <img
                                    referrerPolicy="no-referrer"
                                        src={user.photoURL || ''}
                                        alt="user"
                                        className='w-10 h-10 rounded-full border-2 border-blue-900 object-cover' />
                                    <div className="tooltip-content ">
                                        <div className="animate-bounce text-white  text-xl">{user.displayName}</div>
                                    </div>

                                </div>
                            </div>

                            <button onClick={handleLogout} className="btn bg-blue-900 hover:bg-blue-800 text-white">Logout</button>
                        </div>
                        :
                        <div className='flex gap-2'>
                            <Link to='/auth/login' className="btn bg-blue-900 hover:bg-blue-800 text-white">Login</Link>
                            <Link to='/auth/register' className="btn bg-blue-900 hover:bg-blue-800 text-white">Register </Link>
                        </div>
                }


            </div>
        </div>
    );
};

export default Navbar;