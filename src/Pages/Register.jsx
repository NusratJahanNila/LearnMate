import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import { Link } from 'react-router';

const Register = () => {
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <div className="card-body">
                    <h1 className="text-2xl font-bold text-center text-green-800">Register Here!</h1>
                    <form>
                        <fieldset className="fieldset">
                            {/* Name */}
                            <label className="label">Email</label>
                            <input 
                            type="text" 
                            className="input" 
                            placeholder="Name" 
                            />
                            {/* PhotoURL */}
                            <label className="label">Email</label>
                            <input 
                            type="text" 
                            className="input" 
                            placeholder="Photo URL" 
                            />
                            {/* email */}
                            <label className="label">Email</label>
                            <input 
                            type="email" 
                            className="input" 
                            placeholder="Email" 
                            />
                            {/* password */}
                            <label className="label">Password</label>
                            <input 
                            type="password" 
                            className="input" 
                            placeholder="Password"
                             />
                            <div><a className="link link-hover">Forgot password?</a></div>
                            <button className="bg-green-600 text-white  font-semibold hover:bg-green-700 btn">Register </button>
                        </fieldset>
                    </form>
                    <button className="btn bg-white text-black border-[#e5e5e5] hover:shadow-sm">
                        <FcGoogle />
                        Login with Google
                    </button>
                    <p className='text-center'>Already have an account? <Link to='/auth/login' className='text-green-800 hover:underline'>Login</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Register;