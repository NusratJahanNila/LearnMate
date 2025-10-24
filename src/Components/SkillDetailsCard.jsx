import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useParams } from 'react-router';
import AOS from 'aos';
import 'aos/dist/aos.css';


const SkillDetailsCard = ({ skills }) => {
    const [skill, setSkill] = useState({});
    const { id } = useParams();
    // console.log(id);
    useEffect(() => {
        const skilldata = skills.find(skill => skill.skillId == id);
        setSkill(skilldata);
    }, [id, skills])
    // console.log(skill);


    const handleSubmit=(e)=>{
        e.preventDefault();
        toast.success("Successfully booked the session!!");
        e.target.name.value='';
        e.target.email.value='';

    }

    // animation
        useEffect(() => {
                AOS.init({
                    duration: 1000, 
                    offset: 100,
                    once: true,
                });
            }, []);
    return (
        <div className='w-11/12 mx-auto py-15'>
            {
                skill && <div className='grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-white shadow-lg rounded-2xl p-8'>
                    <div className=''>
                        <div>
                            <img
                                src={skill.image}
                                alt={skill.skillName}
                                className="w-50 object-cover rounded-xl"
                                data-aos='fade-down'
                            />
                        </div>

                        <div className="space-y-3 mt-3">
                            <h2 className="text-3xl font-bold text-green-800" data-aos="fade-up" data-aos-delay="100">
                                {skill.skillName}
                            </h2>
                            <p className="text-gray-700" data-aos="fade-up" data-aos-delay="100">
                                <span className="font-semibold">Category:</span> {skill.category}
                            </p>
                            <p className="text-gray-700" data-aos="fade-up" data-aos-delay="100">
                                <span className="font-semibold">Provider:</span> {skill.providerName}
                            </p>
                            <p className="text-gray-700" data-aos="fade-up" data-aos-delay="100">
                                <span className="font-semibold">Email:</span> {skill.providerEmail}
                            </p>
                            <p className="text-gray-700" data-aos="fade-up" data-aos-delay="100">
                                <span className="font-semibold">Rating:</span> ⭐ {skill.rating}
                            </p>
                            <p className="text-gray-700" data-aos="fade-up" data-aos-delay="100">
                                <span className="font-semibold">Slots Available:</span>{" "}
                                {skill.slotsAvailable}
                            </p>
                            <p className="text-gray-700  font-semibold" data-aos="fade-up" data-aos-delay="100">
                                Price: <span>${skill.price}</span> 
                            </p>
                            <p className="text-gray-600 font-semibold" data-aos="fade-up" data-aos-delay="100">Description: <span className='font-normal'>{skill.description}</span></p>
                        </div>
                    </div>


                    <div className="bg-green-50 mt-12 p-8 rounded-2xl shadow-md" data-aos="fade-right" data-aos-delay="100">
                        <h3 className="text-2xl font-semibold text-green-800 mb-5 text-center">
                            Book a Session
                        </h3>
                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5 max-w-lg mx-auto text-gray-800"
                        >
                            <div>
                                <label className="block mb-2 font-medium">Your Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    placeholder="Enter your name"
                                    className="w-full border border-gray-300 rounded-lg p-3 "
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">Your Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    placeholder="Enter your email"
                                    className="w-full border border-gray-300 rounded-lg p-3"
                                />
                            </div>

                            <button className="w-full bg-green-600 text-white  font-semibold hover:bg-green-700 btn" >Submit</button>
                        </form>
                    </div>
                </div>
            }

        </div >
    );
};

export default SkillDetailsCard;