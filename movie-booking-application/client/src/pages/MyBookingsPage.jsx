import React, { useEffect, useState, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user) {
      api.get('/bookings/me').then(res => {
        setBookings(res.data.data);
        setLoading(false);
      });
    }
  }, [user]);

  const handleCancel = async (id) => {
    await api.put(`/bookings/${id}`, { status: 'cancelled' });
    setBookings(bookings.map(b => b._id === id ? { ...b, status: 'cancelled' } : b));
  };

  if (loading) return <div className="text-center py-8">Loading...</div>;
  if (!user) return <div className="text-center py-8">Please login to view your bookings.</div>;

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">My Bookings</h1>
      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr>
            <th className="p-2">Movie</th>
            <th className="p-2">Theatre</th>
            <th className="p-2">Show Time</th>
            <th className="p-2">Seats</th>
            <th className="p-2">Total Price</th>
            <th className="p-2">Status</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(booking => (
            <tr key={booking._id}>
              <td className="p-2">{booking.showId.movieId.title}</td>
              <td className="p-2">{booking.showId.theatreId.name}</td>
              <td className="p-2">{new Date(booking.showId.showTime).toLocaleString()}</td>
              <td className="p-2">{booking.seats.length}</td>
              <td className="p-2">₹{booking.totalPrice}</td>
              <td className="p-2">{booking.status}</td>
              <td className="p-2">
                {booking.status === 'booked' && (
                  <button onClick={() => handleCancel(booking._id)} className="bg-red-500 text-white px-3 py-1 rounded">Cancel</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyBookingsPage;
