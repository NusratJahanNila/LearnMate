import React, { useState } from 'react';
import { AuthContext } from '../Components/AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth } from '../Firebase/firebase.init';

const googleProvider=new GoogleAuthProvider();

const AuthProvider = ({children}) => {
    const [user,setUser]=useState(null);
// Register
    const createUser=(email,password)=>{
        return createUserWithEmailAndPassword(auth,email,password);
    }
// Login 
    const loginWithEmailPassword=(email,password)=>{
        return signInWithEmailAndPassword(auth, email, password);
    }
// Google signin
    const googleSignIn=()=>{
        return signInWithPopup(auth,googleProvider);
    }


    const authData={
        user,
        setUser,
        createUser,
        googleSignIn,
        loginWithEmailPassword,
    }

    return <AuthContext value={authData}>
        {children}
    </AuthContext>
};

export default AuthProvider;