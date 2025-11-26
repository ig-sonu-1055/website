import React, { useEffect, useState } from 'react';
import api from '../services/api';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState({ movies: 0, theatres: 0, shows: 0, bookings: 0 });
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/movies'),
      api.get('/theatres'),
      api.get('/shows'),
      api.get('/bookings'),
    ]).then(([movies, theatres, shows, bookings]) => {
      setStats({
        movies: movies.data.data.length,
        theatres: theatres.data.data.length,
        shows: shows.data.data.length,
        bookings: bookings.data.data.length,
      });
      setRecentBookings(bookings.data.data.slice(0, 5));
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-blue-100 p-4 rounded text-center">
          <div className="text-lg font-semibold">Movies</div>
          <div className="text-2xl">{stats.movies}</div>
        </div>
        <div className="bg-blue-100 p-4 rounded text-center">
          <div className="text-lg font-semibold">Theatres</div>
          <div className="text-2xl">{stats.theatres}</div>
        </div>
        <div className="bg-blue-100 p-4 rounded text-center">
          <div className="text-lg font-semibold">Shows</div>
          <div className="text-2xl">{stats.shows}</div>
        </div>
        <div className="bg-blue-100 p-4 rounded text-center">
          <div className="text-lg font-semibold">Bookings</div>
          <div className="text-2xl">{stats.bookings}</div>
        </div>
      </div>
      <h2 className="text-xl font-semibold mb-4">Recent Bookings</h2>
      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr>
            <th className="p-2">User</th>
            <th className="p-2">Movie</th>
            <th className="p-2">Theatre</th>
            <th className="p-2">Show Time</th>
            <th className="p-2">Seats</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {recentBookings.map(booking => (
            <tr key={booking._id}>
              <td className="p-2">{booking.userId?.name || 'N/A'}</td>
              <td className="p-2">{booking.showId.movieId.title}</td>
              <td className="p-2">{booking.showId.theatreId.name}</td>
              <td className="p-2">{new Date(booking.showId.showTime).toLocaleString()}</td>
              <td className="p-2">{booking.seats.length}</td>
              <td className="p-2">{booking.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboardPage;
