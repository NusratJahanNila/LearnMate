import React from 'react';
import { FaStar } from 'react-icons/fa';

const TopProvider = ({skills}) => {
    // console.log(skills);
    return (
        <div className='w-11/12 mx-auto py-15'>
            <h2 className="text-3xl font-bold text-center mb-10 text-green-700">
                Top Rated Providers
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 ">
                {
                    skills.map(skill=>skill.rating>4.7 && <div className="card card-border bg-base-100 w-full">
                    <div className="card-body">
                        <div className='text-center'>
                            <h2 className="font-bold text-2xl">{skill.providerName}</h2>
                            <p className='text-gray-400'>{skill.providerEmail}</p>
                        </div>
                        <div className="border-dashed border text-gray-400 "></div>
                        <div className='text-gray-500 font-bold'>
                            <h3>Expertise: {skill.skillName}</h3>
                            <div className="flex items-center gap-2 text-yellow-500">
                                <FaStar />
                                <span className="text-gray-500 font-medium">
                                   {skill.rating}
                                </span>
                            </div>
                        </div>
                        <div className="card-actions justify-end">
                            <button className="w-full bg-green-600 text-white py-2 hover:bg-green-700 btn">
                                View Profile
                            </button>
                        </div>
                    </div>
                </div>)
                }
                {/* <div className="card card-border bg-base-100 w-96">
                    <div className="card-body">
                        <div className='text-center'>
                            <h2 className="font-bold text-2xl">Nusrat Jahan</h2>
                            <p className='text-gray-400'>nnusratjahan330@gmail.com</p>
                        </div>
                        <div className="border-dashed border text-gray-400 "></div>
                        <div className='text-gray-500 font-bold'>
                            <h3>Expertise: Web Develpoment</h3>
                            <div className="flex items-center gap-2 text-yellow-500">
                                <FaStar />
                                <span className="text-gray-500 font-medium">
                                    4.9
                                </span>
                            </div>
                        </div>
                        <div className="card-actions justify-end">
                            <button className="w-full bg-green-600 text-white py-2 hover:bg-green-700 btn">
                                View Profile
                            </button>
                        </div>
                    </div>
                </div> */}
            </div>
        </div>
    );
};

export default TopProvider;