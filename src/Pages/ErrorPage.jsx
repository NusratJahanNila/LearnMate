import React from 'react';
import errorImg from '../assets/404-error.jpg'
const ErrorPage = () => {
    return (
        <div className='flex justify-center items-center min-h-screen'>
            <img src={errorImg} alt="" className='w-120 h-80' />
            
        </div>
    );
};

export default ErrorPage;