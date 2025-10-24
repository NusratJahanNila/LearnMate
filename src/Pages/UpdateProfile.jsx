import React, { use } from 'react';
import { AuthContext } from '../Components/AuthContext';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router';

const UpdateProfile = () => {
    // Navigate to home page
    const navigate = useNavigate();
    // AuthContext
    const { upderUser, setUser, user } = use(AuthContext);
    const handleUpdateUser = (e) => {
        e.preventDefault();
        const from = e.target;
        const displayName = from.name.value;
        const photoURL = from.photo.value;

        console.log({ displayName, photoURL });

        // Update User
        upderUser({ displayName, photoURL })
            .then(() => {
                setUser({...user,displayName,photoURL});
                toast.success('User profile updated successfully!!')
                navigate('/profile')
            })
            .catch((err) => {
                console.log(err);
                setUser(user);
            });
    }
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="card bg-green-50 w-full max-w-sm shrink-0 shadow-2xl">
                <div className="card-body">
                    <h1 className="text-2xl font-bold text-center text-green-800">Update Profile</h1>
                    <form onSubmit={handleUpdateUser}>
                        <fieldset className="fieldset">
                            {/* Name */}
                            <label className="label">Email</label>
                            <input
                                name='name'
                                type="text"
                                placeholder="Name"
                                className="w-full border border-gray-300 rounded-lg p-3 "
                            />
                            {/* PhotoURL */}
                            <label className="label">Email</label>
                            <input
                                name='photo'
                                type="text"
                                placeholder="Photo URL"
                                className="w-full border border-gray-300 rounded-lg p-3 "
                            />
                            <button className="bg-green-600 text-white  font-semibold hover:bg-green-700 btn">Update </button>
                        </fieldset>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default UpdateProfile;