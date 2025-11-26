import React, { useEffect, useState } from 'react';
import api from '../services/api';

const AdminMoviesPage = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: '', description: '', language: '', genre: '', duration: '', releaseDate: '', posterUrl: '' });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  const fetchMovies = () => {
    api.get('/movies').then(res => {
      setMovies(res.data.data);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      if (editId) {
        await api.put(`/movies/${editId}`, form);
      } else {
        await api.post('/movies', form);
      }
      setForm({ title: '', description: '', language: '', genre: '', duration: '', releaseDate: '', posterUrl: '' });
      setEditId(null);
      fetchMovies();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving movie');
    }
  };

  const handleEdit = movie => {
    setForm({ ...movie });
    setEditId(movie._id);
  };

  const handleDelete = async id => {
    if (window.confirm('Delete this movie?')) {
      await api.delete(`/movies/${id}`);
      fetchMovies();
    }
  };

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Manage Movies</h1>
      <form onSubmit={handleSubmit} className="bg-white rounded shadow p-6 mb-6 flex flex-col gap-4">
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} className="border p-2 rounded" required />
        <input name="description" placeholder="Description" value={form.description} onChange={handleChange} className="border p-2 rounded" />
        <input name="language" placeholder="Language" value={form.language} onChange={handleChange} className="border p-2 rounded" />
        <input name="genre" placeholder="Genre" value={form.genre} onChange={handleChange} className="border p-2 rounded" />
        <input name="duration" type="number" placeholder="Duration (min)" value={form.duration} onChange={handleChange} className="border p-2 rounded" />
        <input name="releaseDate" type="date" value={form.releaseDate?.slice(0,10) || ''} onChange={handleChange} className="border p-2 rounded" />
        <input name="posterUrl" placeholder="Poster URL" value={form.posterUrl} onChange={handleChange} className="border p-2 rounded" />
        {error && <div className="text-red-500">{error}</div>}
        <button type="submit" className="bg-blue-600 text-white py-2 rounded">{editId ? 'Update' : 'Add'} Movie</button>
        {editId && <button type="button" onClick={() => { setEditId(null); setForm({ title: '', description: '', language: '', genre: '', duration: '', releaseDate: '', posterUrl: '' }); }} className="bg-gray-400 text-white py-2 rounded">Cancel Edit</button>}
      </form>
      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr>
            <th className="p-2">Title</th>
            <th className="p-2">Genre</th>
            <th className="p-2">Language</th>
            <th className="p-2">Duration</th>
            <th className="p-2">Release Date</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {movies.map(movie => (
            <tr key={movie._id}>
              <td className="p-2">{movie.title}</td>
              <td className="p-2">{movie.genre}</td>
              <td className="p-2">{movie.language}</td>
              <td className="p-2">{movie.duration}</td>
              <td className="p-2">{new Date(movie.releaseDate).toLocaleDateString()}</td>
              <td className="p-2 flex gap-2">
                <button onClick={() => handleEdit(movie)} className="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
                <button onClick={() => handleDelete(movie._id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminMoviesPage;
