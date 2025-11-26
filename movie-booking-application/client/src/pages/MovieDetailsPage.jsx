import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

const MovieDetailsPage = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      const res = await api.get(`/movies/${id}`);
      setMovie(res.data.data);
    };
    const fetchShows = async () => {
      const res = await api.get('/shows');
      setShows(res.data.data.filter(show => show.movieId._id === id && show.isActive));
    };
    Promise.all([fetchMovie(), fetchShows()]).then(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-center py-8">Loading...</div>;
  if (!movie) return <div className="text-center py-8">Movie not found</div>;

  return (
    <div className="container mx-auto py-8">
      <div className="flex flex-col md:flex-row gap-8">
        <img src={movie.posterUrl} alt={movie.title} className="w-64 h-96 object-cover rounded" />
        <div>
          <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>
          <p className="mb-2">{movie.genre} | {movie.language}</p>
          <p className="mb-2">{movie.description}</p>
          <p className="mb-2">Duration: {movie.duration} min</p>
          <p className="mb-2">Release: {new Date(movie.releaseDate).toLocaleDateString()}</p>
        </div>
      </div>
      <h2 className="text-xl font-semibold mt-8 mb-4">Upcoming Shows</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {shows.length === 0 ? (
          <div>No shows available for this movie.</div>
        ) : (
          shows.map(show => (
            <div key={show._id} className="bg-white rounded shadow p-4">
              <p><strong>Theatre:</strong> {show.theatreId.name}, {show.theatreId.city}</p>
              <p><strong>Time:</strong> {new Date(show.showTime).toLocaleString()}</p>
              <p><strong>Price:</strong> ₹{show.price}</p>
              <p><strong>Available Seats:</strong> {show.availableSeats}</p>
              <Link to={`/show/${show._id}`} className="bg-blue-600 text-white px-4 py-2 rounded mt-2 inline-block">Book Now</Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MovieDetailsPage;
