import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { handleError, handleSuccess } from '../utils/handleSuccessError'

const Login = () => {

    const navigate = useNavigate();
    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    })
    const handleChange = (e) => {
        const { name, value } = e.target

        setLoginData((prevData) => ({
            ...prevData,
            [name]: value
        }))
    }

    const handleLogin = async (e) => {
        e.preventDefault();
        console.log({ loginData })

        const { email, password } = loginData
        if (!email || !password) {
            return handleError("All fields are required")
        }
        // API call to backend
        try {
            const url = "http://localhost:8080/auth/login";
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(loginData)
            });
            const result = await response.json();
            const { success, message, jwtToken, name, error } = result;
            if (success) {
                handleSuccess(message);
                localStorage.setItem("token", jwtToken);
                localStorage.setItem("loggedInUser", name);
                setTimeout(() => {
                    navigate('/home')
                }, 1000)
            } else if (error) {
                const errorMsg = error?.details[0]?.message || "Something went wrong";
                handleError(errorMsg);
            } else if (!success) {
                handleError(message);
            }

        } catch (err) {
            handleError(err);
        }

    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
                <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
                    Login Your Account
                </h1>

                <form className="space-y-6" onSubmit={handleLogin}>
                    <div className="space-y-2">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                            Email Address
                        </label>
                        <input
                            onChange={handleChange}
                            type='text'
                            name="email"
                            value={loginData.email}
                            placeholder='Enter your email'
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                            Password
                        </label>
                        <input
                            onChange={handleChange}
                            type='password'
                            name="password"
                            value={loginData.password}
                            placeholder='Enter your password'
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition duration-200 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                        Login
                    </button>

                    <div className="text-center pt-4">
                        <span className="text-gray-600">
                            Don't have an account? {' '}
                            <Link
                                to='/signup'
                                className="text-blue-500 hover:text-blue-700 font-semibold transition duration-200"
                            >
                                Sign Up
                            </Link>
                        </span>
                    </div>
                </form>
            </div>
            <ToastContainer />
        </div>
    )
}

export default Login