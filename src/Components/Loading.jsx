import React from 'react';
import { RiseLoader } from "react-spinners";
const Loading = () => {
    return (
        <div className='min-h-screen flex justify-center items-center'>
            <RiseLoader  color='green'/>
        </div>
    );
};

export default Loading;