import React from 'react';
import SkillDetailsCard from '../Components/SkillDetailsCard';
import useSkills from '../Components/useSkills';

const SkillDetails = () => {
    const {skills}=useSkills();
    // console.log(skills);
    return (
        <div className='max-w-11/12 mx-auto  '>
            <div className=''>
                <SkillDetailsCard skills={skills}></SkillDetailsCard>
            </div>
        </div>
    );
};

export default SkillDetails;