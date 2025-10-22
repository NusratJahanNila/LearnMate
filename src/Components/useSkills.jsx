import { useEffect, useState } from "react"

const useSkills = () => {
    const [skills,setSkills]=useState([]);
    const [loading,setLoading ]=useState(true);
    const [error, setError] = useState(null);

    useEffect(()=>{
        fetch('/skills.json')
        .then(res=>res.json())
        .then(data=>setSkills(data))
        .catch(err=>setError(err))
        .finally(()=>setLoading(false)) 
    },[])
    return {skills,loading,error};
};

export default useSkills;
