import React, { useState } from 'react';
import { AuthContext } from '../Components/AuthContext';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../Firebase/firebase.init';

const AuthProvider = ({children}) => {
    const [user,setUser]=useState(null);
// Register
    const createUser=(email,password)=>{
        return createUserWithEmailAndPassword(auth,email,password);
    }


    const authData={
        user,
        setUser,
        createUser,
    }

    return <AuthContext value={authData}>
        {children}
    </AuthContext>
};

export default AuthProvider;