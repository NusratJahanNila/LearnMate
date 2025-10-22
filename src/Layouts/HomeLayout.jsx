import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';

const HomeLayout = () => {
    return (
        <div>
            <header className='bg-base-100 shadow-sm'>
                <Navbar></Navbar>
            </header>
            <main className='bg-gray-100'>
                <Outlet></Outlet>
            </main>
        </div>
    );
};

export default HomeLayout;