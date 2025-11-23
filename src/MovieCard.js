import React, { useEffect, useState } from "react";
import RatingBar from "./RatingBar";

const apiKey = "da1ba814";

function MovieCard({ imdbID }) {
  const [movie, setMovie] = useState(null);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(`https://www.omdbapi.com/?i=${imdbID}&apikey=${apiKey}`);
        const data = await res.json();
        setMovie(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMovie();
  }, [imdbID]);

  if (!movie) return null;

  return (
    <div className="flip-card perspective-1500 cursor-pointer" onClick={() => setFlipped(!flipped)}>
      <div className={`flip-card-inner transition-transform duration-700 ${flipped ? "rotate-y-180" : ""} transform-style-3d`}>
        {/* Front */}
        <div className="flip-card-front bg-gray-800 text-white rounded-xl shadow-lg overflow-hidden">
          <img
            src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
            alt={movie.Title}
            className="w-full h-64 object-cover rounded-t-xl transform transition-transform duration-500 hover:scale-105"
          />
          <div className="p-4">
            <h3 className="font-bold text-lg">{movie.Title}</h3>
            <p className="text-gray-400">{movie.Year}</p>
          </div>
        </div>
        {/* Back */}
        <div className="flip-card-back bg-gray-900 text-white rounded-xl p-4 flex flex-col justify-between rotate-y-180">
          <div>
            <h3 className="font-bold text-lg mb-1">{movie.Title} ({movie.Year})</h3>
            <p className="text-sm mb-1"><strong>Genre:</strong> {movie.Genre}</p>
            <p className="text-sm mb-1"><strong>Director:</strong> {movie.Director}</p>
            <p className="text-sm mb-1"><strong>Actors:</strong> {movie.Actors}</p>
            <p className="text-sm mb-2"><strong>Plot:</strong> {movie.Plot}</p>
          </div>
          <RatingBar rating={movie.imdbRating} />
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
