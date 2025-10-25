import React from 'react';
import { Link } from 'react-router';
import { FaLongArrowAltLeft } from "react-icons/fa";

const SkillPageError = () => {
    return (
        <div className='h-screen flex flex-col gap-3 text-center items-center justify-center'>
            <h1 className='text-3xl font-bold mt-3 text-blue-900'>Skill Details Not Found</h1>
            <Link to='/'><button className='btn text-white bg-blue-900 hover:bg-blue-800 '><FaLongArrowAltLeft /> Go Back</button></Link>
        </div>
    );
};

export default SkillPageError;