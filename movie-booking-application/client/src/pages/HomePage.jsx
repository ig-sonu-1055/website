import React, { useEffect, useState } from 'react';
import { getMovies } from '../services/api';

const HomePage = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMovies().then((res) => {
      setMovies(res.data.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="text-center py-8">Loading movies...</div>;

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Active Movies</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <div key={movie._id} className="bg-white rounded shadow p-4">
            <img src={movie.posterUrl} alt={movie.title} className="w-full h-48 object-cover mb-2 rounded" />
            <h2 className="text-lg font-semibold">{movie.title}</h2>
            <p>{movie.genre} | {movie.language}</p>
            <p>{movie.description}</p>
            <p>Duration: {movie.duration} min</p>
            <p>Release: {new Date(movie.releaseDate).toLocaleDateString()}</p>
            {/* Link to details page will be added later */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
