import React, { useEffect, useState } from 'react';
import api from '../services/api';

const AdminTheatresPage = () => {
  const [theatres, setTheatres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', city: '', address: '', totalSeats: '' });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  const fetchTheatres = () => {
    api.get('/theatres').then(res => {
      setTheatres(res.data.data);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchTheatres();
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      if (editId) {
        await api.put(`/theatres/${editId}`, form);
      } else {
        await api.post('/theatres', form);
      }
      setForm({ name: '', city: '', address: '', totalSeats: '' });
      setEditId(null);
      fetchTheatres();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving theatre');
    }
  };

  const handleEdit = theatre => {
    setForm({ ...theatre });
    setEditId(theatre._id);
  };

  const handleDelete = async id => {
    if (window.confirm('Delete this theatre?')) {
      await api.delete(`/theatres/${id}`);
      fetchTheatres();
    }
  };

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Manage Theatres</h1>
      <form onSubmit={handleSubmit} className="bg-white rounded shadow p-6 mb-6 flex flex-col gap-4">
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} className="border p-2 rounded" required />
        <input name="city" placeholder="City" value={form.city} onChange={handleChange} className="border p-2 rounded" required />
        <input name="address" placeholder="Address" value={form.address} onChange={handleChange} className="border p-2 rounded" required />
        <input name="totalSeats" type="number" placeholder="Total Seats" value={form.totalSeats} onChange={handleChange} className="border p-2 rounded" required />
        {error && <div className="text-red-500">{error}</div>}
        <button type="submit" className="bg-blue-600 text-white py-2 rounded">{editId ? 'Update' : 'Add'} Theatre</button>
        {editId && <button type="button" onClick={() => { setEditId(null); setForm({ name: '', city: '', address: '', totalSeats: '' }); }} className="bg-gray-400 text-white py-2 rounded">Cancel Edit</button>}
      </form>
      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr>
            <th className="p-2">Name</th>
            <th className="p-2">City</th>
            <th className="p-2">Address</th>
            <th className="p-2">Total Seats</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {theatres.map(theatre => (
            <tr key={theatre._id}>
              <td className="p-2">{theatre.name}</td>
              <td className="p-2">{theatre.city}</td>
              <td className="p-2">{theatre.address}</td>
              <td className="p-2">{theatre.totalSeats}</td>
              <td className="p-2 flex gap-2">
                <button onClick={() => handleEdit(theatre)} className="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
                <button onClick={() => handleDelete(theatre._id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminTheatresPage;
