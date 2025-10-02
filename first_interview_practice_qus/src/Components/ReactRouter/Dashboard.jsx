import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const Dashboard = () => {
    return (
        <>
            <div>Dashboard</div>

            <ul className='flex'>
                <li className='p-1'>
                    <NavLink
                        to="/dashboard/courses"
                        className={({ isActive }) => (isActive ? "text-blue-500 font-bold underline" : "text-gray-500")}>
                        Courses
                    </NavLink>
                </li>
                <li className='p-1'>
                    <NavLink
                        to="/dashboard/mock-test"
                        className={({ isActive }) => (isActive ? "text-blue-500 font-bold underline" : "text-gray-500")}>
                        Mock Test
                    </NavLink>
                </li>
                <li className='p-1'>
                    <NavLink
                        to="/dashboard/report"
                        className={({ isActive }) => (isActive ? "text-blue-500 font-bold underline" : "text-gray-500")}>
                        Report
                    </NavLink>
                </li>
            </ul >
            <Outlet />
        </>

    )
}

export default Dashboard