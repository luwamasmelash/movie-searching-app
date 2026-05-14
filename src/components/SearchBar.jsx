import React from 'react'

export const SearchBar = ({searchMovie, setSearchMovie, fetchMovieData, error }) => {
  return (
    <div className='main flex justify-center py-5 px-4'>
        <input
         type="text" 
         value={searchMovie}
         onChange={(e)=> setSearchMovie(e.target.value)}
         placeholder='Search'  
         className='w-80 rounded-l-lg bg-gray-200 placeholder-gray-400 px-2 py-2 outline-none border-2 border-gray-500 text-black'
         />
         <button 
         onClick={fetchMovieData}
          className='rounded-r-lg shadow-md bg-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.9)] hover:bg-cyan-500 px-4 text-white border-b-2 border-t-2 border-r-2 border-cyan-900'>
            Search
         </button>
    </div>
  )
}
