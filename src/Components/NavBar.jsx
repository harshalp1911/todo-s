// NavBAr.jsx
import React from 'react'

const NavBar = () => {
    return (
        <nav className="flex justify-between bg-slate-700 p-4">
            <ul className="flex gap-8 list-none m-0 p-0 text-white">
                <li className='cursor-pointer hover:font-bold transition-all' >Home</li>
                <li className='cursor-pointer hover:font-bold transition-all'>Your tasks</li>
            </ul>
        </nav>
    ) 
}

export default NavBar
