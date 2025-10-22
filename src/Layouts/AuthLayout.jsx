import React from 'react';
import Login from '../Pages/Login';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';
import { Toaster } from 'react-hot-toast';
import Footer from '../Components/Footer';

const AuthLayout = () => {
    return (
        <div>
             <header className='bg-base-100 shadow-sm'>
                <Navbar></Navbar>
            </header>
            <main className='bg-gray-100'>
                <Outlet></Outlet>
                <Toaster />
            </main>
            <footer className='bg-base-300 text-base-content p-10'>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default AuthLayout;