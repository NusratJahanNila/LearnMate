import React, { use } from 'react';
import { AuthContext } from '../Components/AuthContext';
import { Navigate, useLocation } from 'react-router';
import Loading from '../Components/Loading';

const PrivateRoute = ({children}) => {
    const location=useLocation();
    console.log(location)
    // Auth context
    const {user,loading}=use(AuthContext);
    if(loading){
        return <Loading></Loading>
    }
    if(user && user?.email){
        return children;
    }
    return <Navigate to='/auth/login' state={location.pathname}></Navigate>;
};

export default PrivateRoute;