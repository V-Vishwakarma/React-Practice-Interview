import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
    return (
        <>
            <div className='flex items-start'>Navbar</div>

            {/* if we are using the a tag so it will make full page refresh 
            but react is a SPA we to avoid the refreshing thing we can use another method */}
            {/* <ul className='p-2'>
                <li className='flex items-start'>
                    <a href="/home">Home</a>
                </li>
                <li className='flex items-start'>
                    <a href="/about">About</a>
                </li>
                <li className='flex items-start'>
                    <a href="/dashboard">Dashboard</a>
                </li>
            </ul> */}


            {/* We can use Link from reac-router-dom */}
            {/* <ul className='flex items-start '>
                <li className='p-1'>
                    <Link to="/">Home</Link>
                </li>
                <li className='p-1'>
                    <Link to="/about">About</Link>
                </li>
                <li className='p-1'>
                    <Link to="/dashboard">Dashboard</Link>
                </li>
            </ul> */}



            {/* We can use NavLink from reac-router-dom */}
            {/* it just provide a predefine class so that you can see which is active and which is not  */}
            isActive is the name of that class
            <ul className='flex items-start '>
                <li className='p-1'>
                    <NavLink
                        to="/"
                        className={({ isActive }) => (isActive ? "text-blue-500 font-bold underline" : "text-gray-500")}>
                        Home
                    </NavLink>
                </li>
                <li className='p-1'>
                    <NavLink
                        to="/about"
                        className={({ isActive }) => (isActive ? "text-blue-500 font-bold underline" : "text-gray-500")}>
                        About
                    </NavLink>
                </li>
                <li className='p-1'>
                    <NavLink
                        to="/dashboard"
                        className={({ isActive }) => (isActive ? "text-blue-500 font-bold underline" : "text-gray-500")}>
                        Dashboard
                    </NavLink>
                </li>

                {/* now using the params  */}
                <li className='p-1'>
                    <NavLink
                        to="/student"
                        className={({ isActive }) => (isActive ? "text-blue-500 font-bold underline" : "text-gray-500")}>
                        Student
                    </NavLink>
                </li>

            </ul >
        </>
    )
}

export default Navbar