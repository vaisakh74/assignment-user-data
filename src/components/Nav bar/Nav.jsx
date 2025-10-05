import React from 'react'
import { NavLink } from "react-router";


export default function Nav() {
    return (
        <>
            <nav className='container-fluid navbar justify-content-end p-5'>
                <ul className='navbar-nav flex-row gap-5 '>
                    <li className='nav-item'>
                        {/* <a href="" className='nav-link'>Home</a> */}

                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                isActive ? "active nav-link" : "nav-link"
                            }
                        >
                            Home
                        </NavLink>





                    </li>
                    <li className='nav-item'>
                        {/* <a href="" className='nav-link'>About</a> */}
                        <NavLink
                            to="/about"
                            className={({ isActive }) =>
                                isActive ? "active nav-link" : "nav-link"
                            }
                        >
                            About
                        </NavLink>
                    </li>
                    <li className='nav-item'>
                        {/* <a href="" className='nav-link'>User</a> */}
                        <NavLink
                            to="/user"
                            className={({ isActive }) =>
                                isActive ? "active nav-link" : "nav-link"
                            }
                        >
                            User
                        </NavLink>
                    </li>
                </ul>
                {/* <button className='btn btn-primary'>46546546</button> */}
            </nav>
        </>
    )
}
