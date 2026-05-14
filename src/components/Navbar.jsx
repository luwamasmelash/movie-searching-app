import React from 'react'

export const Navbar = () => {
  return (
    <div className='main flex z-20 lg:flex md:flex flex-wrap justify-between items-center px-4 py-1 bg-[#141428]  shadow-md sticky top-0'>
        <div className='left flex items-center space-x-3'>
            <img className='w-15' src="https://movie-app-88kamal.vercel.app/clipart3105859.png" alt="image" />
            <h2 className='handwriting  text-4xl logo font-bold text-2xl text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.9)] text-center'>MovieMasala</h2>
        </div>
        <div className="right">
            <ul className='flex space-x-4 text-white justify-center'>
                <li className='cursor-pointer'>Home</li>
                <li className='cursor-pointer'>About</li>
                <li className='cursor-pointer'>Contact</li>
                <li className='cursor-pointer'>Services</li>
            </ul>
        </div>
    </div>
  )
}
