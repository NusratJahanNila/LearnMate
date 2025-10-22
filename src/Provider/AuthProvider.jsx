import React from 'react';
import { AuthContext } from '../Components/AuthContext';

const AuthProvider = ({children}) => {




    
    return <AuthContext>
        {children}
    </AuthContext>
};

export default AuthProvider;