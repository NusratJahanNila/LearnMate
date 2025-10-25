import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useParams } from 'react-router';
import AOS from 'aos';
import 'aos/dist/aos.css';
import SkillPageError from '../Pages/SkillPageError';
import { FaUserEdit } from 'react-icons/fa';
import { IoIosMail } from "react-icons/io";


const SkillDetailsCard = ({ skills }) => {
    const [skill, setSkill] = useState({});
    const { id } = useParams();
    // animation
    useEffect(() => {
        AOS.init({
            duration: 1000,
            offset: 100,
            once: true,
        });
    }, []);

    useEffect(() => {
        const skilldata = skills.find((skill) => skill.skillId == id);
        setSkill(skilldata);
    }, [id, skills]);

    if (!skill) {
        return <SkillPageError></SkillPageError>
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        toast.success('Successfully booked the session!!');
        e.target.name.value = '';
        e.target.email.value = '';
    };





    return (
        <div className="w-11/12 mx-auto py-15">
            {skill && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-white shadow-lg rounded-2xl p-8">
                    <div className=''>
                        <div>
                            <img
                                src={skill.image}
                                alt={skill.skillName}
                                className="w-50 object-cover rounded-xl"
                                data-aos="fade-down"
                            />
                        </div>

                        <div className="space-y-2 mt-3">
                            {/* category */}
                            <p className="text-blue-900 font-semibold w-fit p-1 rounded-md  bg-blue-50">
                                <span className="font-semibold text-gray-800"></span>
                                {skill.category}
                            </p>
                            {/* name */}
                            <h2
                                className="text-3xl font-bold text-blue-900"
                                data-aos="fade-up"
                                data-aos-delay="100"
                            >
                                {skill.skillName}
                            </h2>
                            {/* description */}
                            <p className='text-gray-500' data-aos="fade-up" data-aos-delay="100">{skill.description}</p>

                            <div className='border border-dashed text-gray-300'></div>

                            <div className="flex justify-between">
                                {/* price */}
                                <p
                                    className="font-semibold  text-blue-900"
                                    data-aos="fade-up"
                                    data-aos-delay="100"
                                >
                                    Price: <span>${skill.price}</span>
                                </p>
                                {/* rating */}
                                <p className=" text-blue-900" data-aos="fade-up" data-aos-delay="100">
                                    <span className="font-semibold "> </span> ⭐
                                    {skill.rating}
                                </p>
                                {/* slot */}
                                <p className=" text-blue-900" data-aos="fade-up" data-aos-delay="100">
                                    <span className="font-semibold ">
                                        Slots : </span>
                                    {skill.slotsAvailable}
                                </p>
                            </div>

                            <div className='border border-dashed text-gray-300'></div>

                            <div className="bg-blue-50 p-2 rounded-lg">
                                {/* provider */}
                                <p className="text-gray-700 font-bold text-2xl flex gap-3 items-center" data-aos="fade-up" data-aos-delay="100">
                                    <span className="font-semibold text-gray-800 text-2xl"><FaUserEdit /> </span>
                                    {skill.providerName}
                                </p>
                                {/* email */}
                                <p className="text-gray-700 flex gap-3 items-center " data-aos="fade-up" data-aos-delay="100">
                                    <span className="font-semibold text-gray-800 text-2xl"><IoIosMail /></span>
                                    {skill.providerEmail}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div
                        className="bg-indigo-50 mt-12 p-8 rounded-2xl shadow-md"
                        data-aos="fade-right"
                        data-aos-delay="100"
                    >
                        <h3 className="text-2xl font-semibold text-indigo-700 mb-5 text-center">
                            Book a Session
                        </h3>
                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5 max-w-lg mx-auto text-gray-800"
                        >
                            <div>
                                <label className="block mb-2 font-medium text-gray-700">
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    placeholder="Enter your name"
                                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium text-gray-700">
                                    Your Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    placeholder="Enter your email"
                                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-blue-500"
                                />
                            </div>

                            <button
                                className="w-full bg-blue-900 text-white font-semibold rounded-lg py-3 hover:bg-blue-800 transition-all duration-200"
                            >
                                Submit
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SkillDetailsCard;
