import React, { useState } from "react";
import MovieCard from "./MovieCard";

const apiKey = "da1ba814";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);

  const searchMovies = async () => {
    if (!query) return;
    try {
      const res = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${apiKey}`);
      const data = await res.json();
      if (data.Response === "True") setMovies(data.Search);
      else setMovies([]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold mb-6 text-yellow-400">🎬 Movie App</h1>

      <div className="flex w-full max-w-md mb-6">
        <input
          type="text"
          placeholder="Search movies..."
          className="flex-1 p-2 rounded-l-lg border border-gray-700 bg-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-white"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && searchMovies()}
        />
        <button
          onClick={searchMovies}
          className="bg-yellow-500 text-gray-900 px-4 rounded-r-lg hover:bg-yellow-400 transition-colors font-semibold"
        >
          Search
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full max-w-7xl">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} imdbID={movie.imdbID} />
        ))}
      </div>
    </div>
  );
}

export default App;
