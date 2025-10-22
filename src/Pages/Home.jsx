import React from 'react';
import Slider from '../Components/Slider';
import useSkills from '../Components/useSkills';
import PopularSkills from '../Components/PopularSkills';

const Home = () => {
    const {skills}=useSkills();
    console.log(skills);
    return (
        <div>
            <Slider skills={skills}></Slider>
            <PopularSkills skills={skills} ></PopularSkills>
        </div>
    );
};

export default Home;