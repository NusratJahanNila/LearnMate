import React, { useEffect, useState } from 'react';
import { AuthContext } from '../Components/AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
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
// SignOut
    const logout=()=>{
        return signOut(auth);
    }
// Update Profile
    const upderUser=(updateData)=>{
        return updateProfile(auth.currentUser,updateData);
    }
// OnAuthStateChange
    useEffect(()=>{
        const unsubscribe=onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser);
        })
        return ()=>{
            unsubscribe();
        }
    },[])

    const authData={
        user,
        setUser,
        createUser,
        googleSignIn,
        loginWithEmailPassword,
        logout,
        upderUser,
    }

    return <AuthContext value={authData}>
        {children}
    </AuthContext>
};

export default AuthProvider;