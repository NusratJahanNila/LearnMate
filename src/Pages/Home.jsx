import React from 'react';
import Slider from '../Components/Slider';
import useSkills from '../Components/useSkills';
import PopularSkills from '../Components/PopularSkills';
import TopProvider from '../Components/TopProvider';
import HowItWorks from '../Components/HowItWorks';
import Loading from '../Components/Loading';
import WhyLearnmate from '../Components/WhyLearnmate';

const Home = () => {
    const {skills,loading}=useSkills();
    // console.log(skills);
    if(loading){
        return <Loading></Loading>
    }
    return (
        <div>
            <Slider skills={skills}></Slider>
            <PopularSkills skills={skills} ></PopularSkills>
            <TopProvider skills={skills}></TopProvider>
            <HowItWorks></HowItWorks>
            <WhyLearnmate></WhyLearnmate>
        </div>
    );
};

export default Home;