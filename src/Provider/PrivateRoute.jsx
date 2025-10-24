import React, { use } from 'react';
import { AuthContext } from '../Components/AuthContext';
import { Navigate } from 'react-router';
import Loading from '../Components/Loading';

const PrivateRoute = ({children}) => {
    // Auth context
    const {user,loading}=use(AuthContext);
    if(loading){
        return <Loading></Loading>
    }
    if(user && user?.email){
        return children;
    }
    return <Navigate to={'/auth/login'}></Navigate>;
};

export default PrivateRoute;