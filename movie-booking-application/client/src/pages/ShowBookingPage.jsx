import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const ShowBookingPage = () => {
  const { id } = useParams();
  const [show, setShow] = useState(null);
  const [seatCount, setSeatCount] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  useEffect(() => {
    api.get(`/shows/${id}`).then(res => {
      setShow(res.data.data);
      setLoading(false);
    });
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!user) {
      setError('Please login to book seats.');
      return;
    }
    try {
      const res = await api.post('/bookings', {
        showId: id,
        seats: Array.from({ length: seatCount }, (_, i) => i + 1),
        totalPrice: show.price * seatCount,
      });
      setSuccess('Booking successful!');
      setTimeout(() => navigate('/my-bookings'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    }
  };

  if (loading) return <div className="text-center py-8">Loading...</div>;
  if (!show) return <div className="text-center py-8">Show not found</div>;

  return (
    <div className="max-w-lg mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Book Seats</h1>
      <div className="bg-white rounded shadow p-6 mb-4">
        <p><strong>Movie:</strong> {show.movieId.title}</p>
        <p><strong>Theatre:</strong> {show.theatreId.name}, {show.theatreId.city}</p>
        <p><strong>Time:</strong> {new Date(show.showTime).toLocaleString()}</p>
        <p><strong>Price per seat:</strong> ₹{show.price}</p>
        <p><strong>Available Seats:</strong> {show.availableSeats}</p>
      </div>
      <form onSubmit={handleBooking} className="flex flex-col gap-4">
        <label>
          Number of seats:
          <input type="number" min="1" max={show.availableSeats} value={seatCount} onChange={e => setSeatCount(Number(e.target.value))} className="border p-2 rounded w-full" required />
        </label>
        <div className="font-semibold">Total Price: ₹{show.price * seatCount}</div>
        {error && <div className="text-red-500">{error}</div>}
        {success && <div className="text-green-600">{success}</div>}
        <button type="submit" className="bg-blue-600 text-white py-2 rounded">Confirm Booking</button>
      </form>
    </div>
  );
};

export default ShowBookingPage;
