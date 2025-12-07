// src/pages/Admin/Setups/Countries.jsx
import React, { useState, useEffect } from 'react';
import api from '../../../api/api';

const Countries = () => {
  const [countries, setCountries] = useState([]);
  const [name, setName] = useState('');
  const [editId, setEditId] = useState(null);

  // Fetch countries
  const fetchCountries = async () => {
    try {
      const res = await api.get('/countries');
      setCountries(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch countries');
    }
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  // Add or Update country
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name) return alert('Country name is required');

    try {
      if (editId) {
        await api.put(`/countries/${editId}`, { name });
        setEditId(null);
      } else {
        await api.post('/countries', { name });
      }
      setName('');
      fetchCountries();
    } catch (err) {
      console.error(err);
      alert('Failed to save country');
    }
  };

  // Edit
  const handleEdit = (country) => {
    setName(country.name);
    setEditId(country._id);
  };

  // Delete
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure to delete?')) return;
    try {
      await api.delete(`/countries/${id}`);
      fetchCountries();
    } catch (err) {
      console.error(err);
      alert('Failed to delete country');
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Country Setup</h2>

      <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter country name"
          className="border p-2 rounded flex-1"
        />
        <button type="submit" className="bg-yellow-500 text-white px-4 rounded">
          {editId ? 'Update' : 'Add'}
        </button>
      </form>

      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">#</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {countries.map((c, i) => (
            <tr key={c._id}>
              <td className="border p-2">{i + 1}</td>
              <td className="border p-2">{c.name}</td>
              <td className="border p-2 space-x-2">
                <button onClick={() => handleEdit(c)} className="bg-blue-500 text-white px-2 rounded">Edit</button>
                <button onClick={() => handleDelete(c._id)} className="bg-red-500 text-white px-2 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Countries;
