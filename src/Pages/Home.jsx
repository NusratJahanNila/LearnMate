import React from 'react';
import Slider from '../Components/Slider';
import useSkills from '../Components/useSkills';
import PopularSkills from '../Components/PopularSkills';
import TopProvider from '../Components/TopProvider';
import HowItWorks from '../Components/HowItWorks';

const Home = () => {
    const {skills}=useSkills();
    console.log(skills);
    return (
        <div>
            <Slider skills={skills}></Slider>
            <PopularSkills skills={skills} ></PopularSkills>
            <TopProvider skills={skills}></TopProvider>
            <HowItWorks></HowItWorks>
        </div>
    );
};

export default Home;