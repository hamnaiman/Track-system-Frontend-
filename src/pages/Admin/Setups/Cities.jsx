// src/pages/Admin/Setups/Cities.jsx
import React, { useState, useEffect } from 'react';
import api from '../../../api/api';

const Cities = () => {
  const [countries, setCountries] = useState([]);
  const [cities, setCities] = useState([]);
  const [name, setName] = useState('');
  const [countryId, setCountryId] = useState('');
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

  // Fetch cities
  const fetchCities = async () => {
    try {
      const res = await api.get('/cities');
      setCities(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch cities');
    }
  };

  useEffect(() => {
    fetchCountries();
    fetchCities();
  }, []);

  // Add / Update city
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !countryId) return alert('Country & City name required');

    try {
      if (editId) {
        await api.put(`/cities/${editId}`, { name });
        setEditId(null);
      } else {
        await api.post('/cities', { countryId, name });
      }
      setName('');
      setCountryId('');
      fetchCities();
    } catch (err) {
      console.error(err);
      alert('Failed to save city');
    }
  };

  // Edit
  const handleEdit = (city) => {
    setName(city.name);
    setCountryId(city.countryId);
    setEditId(city._id);
  };

  // Delete
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure to delete?')) return;
    try {
      await api.delete(`/cities/${id}`);
      fetchCities();
    } catch (err) {
      console.error(err);
      alert('Failed to delete city');
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">City Setup</h2>

      <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
        <select
          value={countryId}
          onChange={(e) => setCountryId(e.target.value)}
          className="border p-2 rounded"
          required
        >
          <option value="">Select Country</option>
          {countries.map(c => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter city name"
          className="border p-2 rounded flex-1"
          required
        />

        <button type="submit" className="bg-yellow-500 text-white px-4 rounded">
          {editId ? 'Update' : 'Add'}
        </button>
      </form>

      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">#</th>
            <th className="border p-2">Country</th>
            <th className="border p-2">City</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {cities.map((city, i) => (
            <tr key={city._id}>
              <td className="border p-2">{i + 1}</td>
              <td className="border p-2">{countries.find(c => c._id === city.countryId)?.name}</td>
              <td className="border p-2">{city.name}</td>
              <td className="border p-2 space-x-2">
                <button onClick={() => handleEdit(city)} className="bg-blue-500 text-white px-2 rounded">Edit</button>
                <button onClick={() => handleDelete(city._id)} className="bg-red-500 text-white px-2 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Cities;
