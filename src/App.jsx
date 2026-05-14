import React, { useState } from 'react'
import { Navbar } from './components/Navbar'
import { SearchBar } from './components/SearchBar'
import { MovieCard } from './components/MovieCard'


export const App = () => {
    
  const [allMovieData, setAllMovieData] = useState([]);
  const [searchMovie, setSearchMovie] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchMovieData = async () =>{
    try{
      setLoading(true);
      const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
      const res = await fetch(`https://omdbapi.com/?s=${searchMovie}&apikey=${API_KEY}`)
      const data = await res.json();
      setAllMovieData(data.Search);
      console.log(data)
      setLoading(false);
    }
    catch(e){
       console.log(e);
       setLoading(false);
       setError(true);
    }
  } 

  return (
    <div>
      <Navbar />
      <div className="bg">
        <SearchBar 
          searchMovie={searchMovie}
          setSearchMovie={setSearchMovie}
          fetchMovieData={fetchMovieData}
          
        />
        <MovieCard 
           allMovieData={allMovieData}
           loading={loading}
           error={error}
        />
      </div>
    </div>
  )
}
