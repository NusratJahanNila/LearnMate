import React from 'react';
import { CgNotes } from 'react-icons/cg';
import { FaCalendarAlt, FaUserCheck } from 'react-icons/fa';
import { FaMagnifyingGlass } from 'react-icons/fa6';

const HowItWorks = () => {
    return (
        <div className="w-11/12 mx-auto pb-15">
            <h2 className="text-3xl font-bold text-center mb-3 text-green-700">
                How It Works
            </h2>
            <p className='text-center mb-5 text-gray-500'>LearnMate makes learning and teaching easier than ever.<br></br> Follow these simple steps to explore local skills, connect with providers, and book your next learning session in minutes.</p>

            <div className=' grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 '>
                <div className="card card-border bg-base-100 w-full">
                    <div className="card-body">
                        <div className="mx-auto">
                            <FaMagnifyingGlass className='text-green-600 text-4xl mb-3' />
                        </div>
                        <h2 className="font-bold text-center text-2xl">Browse Skills</h2>
                        <p className='text-gray-500'>Explore a wide range of local skills — from music to coding — and discover what interests you most.</p>
                    </div>
                </div>
                <div className="card card-border bg-base-100 w-full">
                    <div className="card-body">
                        <div className="mx-auto">
                            <FaUserCheck className='text-green-600 text-4xl mb-3'/>
                        </div>
                        <h2 className="font-bold text-center text-2xl">Create an Account</h2>
                        <p className='text-gray-500'>Sign up quickly to join the LearnMate community and unlock access to skill details and booking options.</p>
                    </div>
                </div>
                <div className="card card-border bg-base-100 w-full">
                    <div className="card-body">
                        <div className="mx-auto">
                            <CgNotes className='text-green-600 text-4xl mb-3' />
                        </div>
                        <h2 className="font-bold text-center text-2xl">View Details</h2>
                        <p className='text-gray-500'>Check skill descriptions, provider information, ratings, and pricing before making your decision.</p>
                    </div>
                </div>
                <div className="card card-border bg-base-100 w-full">
                    <div className="card-body">
                        <div className="mx-auto">
                            <FaCalendarAlt className='text-green-600 text-4xl mb-3' />
                        </div>
                        <h2 className="font-bold text-center text-2xl">Book a Session</h2>
                        <p className='text-gray-500'>Reserve your preferred session easily and start learning directly from skilled local providers.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HowItWorks;