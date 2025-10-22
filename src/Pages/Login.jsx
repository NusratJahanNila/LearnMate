import React, { useState } from 'react';
import { FaEyeSlash } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import { IoMdEye } from 'react-icons/io';
import { Link } from 'react-router';

const Login = () => {
    // Show Password
    const [showPassword, setShowPassword] = useState(false);
    // Show PAssword
    const handleToggleShowPassword = (e) => {
        e.preventDefault();
        setShowPassword(!showPassword)
    }
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <div className="card-body">
                    <h1 className="text-2xl font-bold text-center text-green-800">Login Here!</h1>
                    <form>
                        <fieldset className="fieldset">
                            <label className="label">Email</label>
                            <input type="email" className="input" placeholder="Email" />
                            {/* password */}
                            <div className="relative">
                                <label className="label">Password</label>
                                <input
                                    name='password'
                                    type={showPassword ? 'text' : 'password'}
                                    className="input"
                                    placeholder="Password"
                                />
                                <button
                                    onClick={handleToggleShowPassword}
                                    className="btn btn-xs absolute right-6 bottom-2">
                                    {showPassword ? <FaEyeSlash /> : <IoMdEye />}
                                </button>
                            </div>
                            <div><a className="link link-hover">Forgot password?</a></div>
                            <button className="bg-green-600 text-white  font-semibold hover:bg-green-700 btn">Login </button>
                        </fieldset>
                    </form>
                    <button className="btn bg-white text-black border-[#e5e5e5] hover:shadow-sm">
                        <FcGoogle />
                        Login with Google
                    </button>
                    <p className='text-center'>Don't have an account? <Link to='/auth/register' className='text-green-800 hover:underline'>Register</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Login;