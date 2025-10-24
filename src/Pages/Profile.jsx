import React, { use } from 'react';
import { AuthContext } from '../Components/AuthContext';
import { Link } from 'react-router';
import { FaRegUserCircle } from 'react-icons/fa';

const Profile = () => {
    // AuthContext
    const { user} = use(AuthContext);
    console.log(user)
    return (
        <div className='bg-gray-100 py-15'>
            <div className="hero bg-green-50 w-80  lg:w-5/12 mx-auto  shadow-sm rounded-lg lg:h-50">
                <div className="hero-content flex-col lg:gap-15 lg:flex-row">
                    {
                        user.photoURL && <img
                        src={user.photoURL || ''}
                        className="max-w-sm w-34 rounded-lg shadow-2xl"
                    /> 

                    }
                    <div>
                        <h1 className="text-xl font-bold text-green-800">{user.displayName}</h1>
                        <p className="py-3 text-gray-500">
                            {user.email}
                        </p>
                        <Link to='/auth/updateUser'><button className="btn bg-green-700 text-white w-ful hover:bg-green-800">Update Profile</button></Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;