import React from 'react';
import { GiMoneyStack } from 'react-icons/gi';
import { LiaChalkboardTeacherSolid } from 'react-icons/lia';
import { MdVerified } from 'react-icons/md';

const WhyLearnmate = () => {
    return (
        <div className="w-11/12 mx-auto pb-15">
            <h2 className="text-3xl font-bold text-center mb-3 text-green-700">
                Why Choose LearnMate?
            </h2>
            <p className='text-center mb-5 text-gray-500'>LearnMate is built to empower your growth by connecting passionate learners and skilled providers within your community. Whether you're learning something new or sharing your expertise, we make skill exchange easy, safe, and affordable for everyone.</p>

            <div className=' grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 '>
                <div className="card card-border bg-base-100 w-full">
                    <div className="card-body">
                        <div className="text-2xl text-center">✔</div>
                        <h2 className="font-bold  text-xl">Verified Local Providers</h2>
                        <p className='text-gray-500'>All providers on LearnMate are verified to ensure trust and quality — so you can learn confidently from real local experts.</p>
                    </div>
                </div>
                <div className="card card-border bg-base-100 w-full">
                    <div className="card-body">
                        <div className="text-2xl text-center">👩🏻‍🏫</div>
                        <h2 className="font-bold  text-xl">
                        Skill Exchange System (Learn & Teach)</h2>
                        <p className='text-gray-500'>Share your skills while learning from others! LearnMate connects people who want to teach learn within the same community.</p>
                    </div>
                </div>
                <div className="card card-border bg-base-100 w-full">
                    <div className="card-body">
                        <div className="text-2xl text-center">💸</div>
                        <h2 className="font-bold  text-xl">Affordable Learning</h2>
                        <p className='text-gray-500'>Get access to professional guidance and local sessions at fair, budget-friendly prices that suit everyone;s needs.</p>
                    </div>
                </div>
                <div className="card card-border bg-base-100 w-full">
                    <div className="card-body">
                        <div className="text-2xl text-center">⭐</div>
                        <h2 className="font-bold  text-xl">Rated by Real Learners</h2>
                        <p className='text-gray-500'>Every session is reviewed by real learners, helping you choose the best providers based on honest feedback and ratings.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WhyLearnmate;