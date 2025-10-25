import { useEffect, useState } from "react"

const useSkills = () => {
    const [skills,setSkills]=useState([]);
    const [loading,setLoading ]=useState(true);


    useEffect(()=>{
        fetch('/skills.json')
        .then(res=>res.json())
        .then(data=>setSkills(data))
        .finally(()=>setLoading(false)) 
    },[])
    return {skills,loading};
};

export default useSkills;
