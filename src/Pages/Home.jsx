import React from 'react';
import Slider from '../Components/Slider';
import PopularSkills from '../Components/PopularSkills';
import TopProvider from '../Components/TopProvider';
import HowItWorks from '../Components/HowItWorks';
import Loading from '../Components/Loading';
import WhyLearnmate from '../Components/WhyLearnmate';
import useSkills from '../Components/useSkills';

const Home = () => {
    const {skills,loading}=useSkills();
    // console.log(skills);
    if(loading){
        return <Loading></Loading>
    }
    return (
        <div className=''>
            <div className="bg-gray-100 pt-10">
                <Slider skills={skills}></Slider>
            </div>
            <PopularSkills skills={skills}></PopularSkills>
            <TopProvider skills={skills}></TopProvider>
            <HowItWorks></HowItWorks>
            <WhyLearnmate></WhyLearnmate>
        </div>
    );
};

export default Home;