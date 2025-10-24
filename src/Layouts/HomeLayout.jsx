import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer';
import { Toaster } from 'react-hot-toast';

const HomeLayout = () => {
    return (
        <div>
            <header className='bg-base-100 shadow-sm'>
                <Navbar></Navbar>
            </header>
            <main className='bg-gray-100 min-h-[65vh]'>
                <Outlet></Outlet>
                <Toaster />
            </main>
            <footer className='bg-base-300 text-base-content p-10'>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default HomeLayout;