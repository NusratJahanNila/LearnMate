import React, { useEffect } from 'react';
import { CgNotes } from 'react-icons/cg';
import { FaCalendarAlt, FaUserCheck } from 'react-icons/fa';
import { FaMagnifyingGlass } from 'react-icons/fa6';
import AOS from 'aos';
import 'aos/dist/aos.css';

const HowItWorks = () => {
    // card animation
    useEffect(() => {
        AOS.init({
            duration: 1000, 
            offset: 100,
            once: true,
        });
    }, []);

    return (
        <div className="w-11/12 mx-auto pb-15">
            <h2 className="text-3xl font-bold text-center mb-3 " data-aos="fade-down"><span className='text-blue-700'>How</span> It Works</h2>

            <p className='text-center mb-5 text-gray-500' data-aos="fade-up" >
                LearnMate makes learning and teaching easier than ever.<br />
                Follow these simple steps to explore local skills, connect with providers, and book your next learning session in minutes.
            </p>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
                <div className="card card-border bg-base-100 w-full" data-aos="fade-up">
                    <div className="card-body">
                        <div className="mx-auto">
                            <FaMagnifyingGlass className='text-blue-900 text-4xl mb-3' />
                        </div>
                        <h2 className="font-bold text-center text-2xl">Browse Skills</h2>
                        <p className='text-gray-500'>
                            Explore a wide range of local skills — from music to coding — and discover what interests you most.
                        </p>
                    </div>
                </div>

                <div
                    className="card card-border bg-base-100 w-full" data-aos="fade-up" data-aos-delay="100">
                    <div className="card-body">
                        <div className="mx-auto">
                            <FaUserCheck className='text-blue-900 text-4xl mb-3'/>
                        </div>
                        <h2 className="font-bold text-center text-2xl">Create an Account</h2>
                        <p className='text-gray-500'>
                            Sign up quickly to join the LearnMate community and unlock access to skill details and booking options.
                        </p>
                    </div>
                </div>

                <div className="card card-border bg-base-100 w-full" data-aos="fade-up" data-aos-delay="200">
                    <div className="card-body">
                        <div className="mx-auto">
                            <CgNotes className='text-blue-900 text-4xl mb-3' />
                        </div>
                        <h2 className="font-bold text-center text-2xl">View Details</h2>
                        <p className='text-gray-500-blue'>
                            Check skill descriptions, provider information, ratings, and pricing before making your decision.
                        </p>
                    </div>
                </div>

                <div className="card card-border bg-base-100 w-full" data-aos="fade-up" data-aos-delay="300">
                    <div className="card-body">
                        <div className="mx-auto">
                            <FaCalendarAlt className='text-blue-900 text-4xl mb-3' />
                        </div>
                        <h2 className="font-bold text-center text-2xl">Book a Session</h2>
                        <p className='text-gray-500'>
                            Reserve your preferred session easily and start learning directly from skilled local providers.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HowItWorks;
