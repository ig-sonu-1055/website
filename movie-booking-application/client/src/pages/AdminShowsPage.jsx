import React, { useEffect, useState } from 'react';
import api from '../services/api';

const AdminShowsPage = () => {
  const [shows, setShows] = useState([]);
  const [movies, setMovies] = useState([]);
  const [theatres, setTheatres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ movieId: '', theatreId: '', showTime: '', price: '', availableSeats: '' });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  const fetchData = () => {
    Promise.all([
      api.get('/shows'),
      api.get('/movies'),
      api.get('/theatres'),
    ]).then(([showsRes, moviesRes, theatresRes]) => {
      setShows(showsRes.data.data);
      setMovies(moviesRes.data.data);
      setTheatres(theatresRes.data.data);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      if (editId) {
        await api.put(`/shows/${editId}`, form);
      } else {
        await api.post('/shows', form);
      }
      setForm({ movieId: '', theatreId: '', showTime: '', price: '', availableSeats: '' });
      setEditId(null);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving show');
    }
  };

  const handleEdit = show => {
    setForm({
      movieId: show.movieId._id,
      theatreId: show.theatreId._id,
      showTime: show.showTime?.slice(0, 16) || '',
      price: show.price,
      availableSeats: show.availableSeats,
    });
    setEditId(show._id);
  };

  const handleDelete = async id => {
    if (window.confirm('Delete this show?')) {
      await api.delete(`/shows/${id}`);
      fetchData();
    }
  };

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Manage Shows</h1>
      <form onSubmit={handleSubmit} className="bg-white rounded shadow p-6 mb-6 flex flex-col gap-4">
        <select name="movieId" value={form.movieId} onChange={handleChange} className="border p-2 rounded" required>
          <option value="">Select Movie</option>
          {movies.map(m => <option key={m._id} value={m._id}>{m.title}</option>)}
        </select>
        <select name="theatreId" value={form.theatreId} onChange={handleChange} className="border p-2 rounded" required>
          <option value="">Select Theatre</option>
          {theatres.map(t => <option key={t._id} value={t._id}>{t.name} ({t.city})</option>)}
        </select>
        <input name="showTime" type="datetime-local" value={form.showTime} onChange={handleChange} className="border p-2 rounded" required />
        <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} className="border p-2 rounded" required />
        <input name="availableSeats" type="number" placeholder="Available Seats" value={form.availableSeats} onChange={handleChange} className="border p-2 rounded" required />
        {error && <div className="text-red-500">{error}</div>}
        <button type="submit" className="bg-blue-600 text-white py-2 rounded">{editId ? 'Update' : 'Add'} Show</button>
        {editId && <button type="button" onClick={() => { setEditId(null); setForm({ movieId: '', theatreId: '', showTime: '', price: '', availableSeats: '' }); }} className="bg-gray-400 text-white py-2 rounded">Cancel Edit</button>}
      </form>
      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr>
            <th className="p-2">Movie</th>
            <th className="p-2">Theatre</th>
            <th className="p-2">Show Time</th>
            <th className="p-2">Price</th>
            <th className="p-2">Available Seats</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {shows.map(show => (
            <tr key={show._id}>
              <td className="p-2">{show.movieId.title}</td>
              <td className="p-2">{show.theatreId.name}</td>
              <td className="p-2">{new Date(show.showTime).toLocaleString()}</td>
              <td className="p-2">₹{show.price}</td>
              <td className="p-2">{show.availableSeats}</td>
              <td className="p-2 flex gap-2">
                <button onClick={() => handleEdit(show)} className="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
                <button onClick={() => handleDelete(show._id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminShowsPage;
