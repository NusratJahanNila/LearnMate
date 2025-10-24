import React, { use } from 'react';
import Login from '../Pages/Login';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';
import { Toaster } from 'react-hot-toast';
import Footer from '../Components/Footer';
import { AuthContext } from '../Components/AuthContext';
import Loading from '../Components/Loading';

const AuthLayout = () => {
    const { loading } = use(AuthContext);
    return (
        <div>
            {
                loading ? <Loading></Loading> : <div className='flex flex-col min-h-screen'>
                    <header className='bg-base-100 shadow-sm '>
                        <Navbar></Navbar>
                    </header>
                    <main className='bg-gray-100 flex-1'>
                        <Outlet></Outlet>
                        <Toaster />
                    </main>
                    <footer className='bg-base-300 text-base-content p-10'>
                        <Footer></Footer>
                    </footer>
                </div>
            }
        </div>
    );
};

export default AuthLayout;