import React, { useEffect, useState } from 'react';
import api from '../services/api';

const AdminBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ movie: '', theatre: '', date: '' });
  const [movies, setMovies] = useState([]);
  const [theatres, setTheatres] = useState([]);

  useEffect(() => {
    Promise.all([
      api.get('/bookings'),
      api.get('/movies'),
      api.get('/theatres'),
    ]).then(([bookingsRes, moviesRes, theatresRes]) => {
      setBookings(bookingsRes.data.data);
      setMovies(moviesRes.data.data);
      setTheatres(theatresRes.data.data);
      setLoading(false);
    });
  }, []);

  const filteredBookings = bookings.filter(b => {
    return (
      (!filter.movie || b.showId.movieId._id === filter.movie) &&
      (!filter.theatre || b.showId.theatreId._id === filter.theatre) &&
      (!filter.date || b.showId.showTime.slice(0, 10) === filter.date)
    );
  });

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">All Bookings</h1>
      <div className="flex gap-4 mb-6">
        <select value={filter.movie} onChange={e => setFilter({ ...filter, movie: e.target.value })} className="border p-2 rounded">
          <option value="">All Movies</option>
          {movies.map(m => <option key={m._id} value={m._id}>{m.title}</option>)}
        </select>
        <select value={filter.theatre} onChange={e => setFilter({ ...filter, theatre: e.target.value })} className="border p-2 rounded">
          <option value="">All Theatres</option>
          {theatres.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
        </select>
        <input type="date" value={filter.date} onChange={e => setFilter({ ...filter, date: e.target.value })} className="border p-2 rounded" />
      </div>
      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr>
            <th className="p-2">User</th>
            <th className="p-2">Movie</th>
            <th className="p-2">Theatre</th>
            <th className="p-2">Show Time</th>
            <th className="p-2">Seats</th>
            <th className="p-2">Total Price</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredBookings.map(booking => (
            <tr key={booking._id}>
              <td className="p-2">{booking.userId?.name || 'N/A'}</td>
              <td className="p-2">{booking.showId.movieId.title}</td>
              <td className="p-2">{booking.showId.theatreId.name}</td>
              <td className="p-2">{new Date(booking.showId.showTime).toLocaleString()}</td>
              <td className="p-2">{booking.seats.length}</td>
              <td className="p-2">₹{booking.totalPrice}</td>
              <td className="p-2">{booking.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminBookingsPage;
