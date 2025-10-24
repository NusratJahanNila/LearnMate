import React, { use } from 'react';
import { AuthContext } from '../Components/AuthContext';

const ForgetPassword = () => {
    // Auth context
    const { email, passwordReset, setEmail } = use(AuthContext);


    const handleReset = (e) => {
        e.preventDefault();
        passwordReset(email)
            .then(() => {
                console.log('hi')
                window.open("https://mail.google.com", "_blank");
            })
            .catch((error) => {
                console.log(error);
            });

    }

    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <div className="card-body">
                    <h1 className="text-xl font-bold text-center text-green-800">Reset Password ?</h1>
                    <form onSubmit={handleReset}>
                        <fieldset className="fieldset">
                            {/* Email */}
                            <label className="label">Email</label>
                            <input
                                name='email'
                                type="email"
                                className="input"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            // ref={emailRef}
                            />
                            <button
                                target='_blank'
                                className="bg-green-600 text-white  font-semibold hover:bg-green-700 btn">Reset</button>

                        </fieldset>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ForgetPassword;