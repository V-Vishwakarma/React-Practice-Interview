import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {

    const navigate = useNavigate();

    return (

        <>
            <div>Home</div>
            <button
                className='px-4 py-2 bg-blue-500 text-white rounded-lg'
                onClick={() => { navigate("/about") }}
            >
                Go to About page with useNavigate
            </button>
        </>
    )
}

export default Home