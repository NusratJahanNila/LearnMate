import React from 'react';
import Slider from '../Components/Slider';
import useSkills from '../Components/useSkills';
import PopularSkills from '../Components/PopularSkills';
import TopProvider from '../Components/TopProvider';

const Home = () => {
    const {skills}=useSkills();
    console.log(skills);
    return (
        <div>
            <Slider skills={skills}></Slider>
            <PopularSkills skills={skills} ></PopularSkills>
            <TopProvider skills={skills}></TopProvider>
        </div>
    );
};

export default Home;