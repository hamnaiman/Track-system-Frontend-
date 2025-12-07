// src/pages/Admin/Setups/BusinessTypes.jsx
import React, { useState, useEffect } from 'react';
import api from '../../../api/api';

const BusinessTypes = () => {
  const [businessTypes, setBusinessTypes] = useState([]);
  const [name, setName] = useState('');
  const [editId, setEditId] = useState(null);

  // Fetch business types
  const fetchBusinessTypes = async () => {
    try {
      const res = await api.get('/business-types');
      setBusinessTypes(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch business types');
    }
  };

  useEffect(() => {
    fetchBusinessTypes();
  }, []);

  // Add / Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name) return alert('Business type name is required');

    try {
      if (editId) {
        await api.put(`/business-types/${editId}`, { name });
        setEditId(null);
      } else {
        await api.post('/business-types', { name });
      }
      setName('');
      fetchBusinessTypes();
    } catch (err) {
      console.error(err);
      alert('Failed to save business type');
    }
  };

  // Edit
  const handleEdit = (bt) => {
    setName(bt.name);
    setEditId(bt._id);
  };

  // Delete
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure to delete?')) return;
    try {
      await api.delete(`/business-types/${id}`);
      fetchBusinessTypes();
    } catch (err) {
      console.error(err);
      alert('Failed to delete business type');
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Business Type Setup</h2>

      <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter business type"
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
          {businessTypes.map((bt, i) => (
            <tr key={bt._id}>
              <td className="border p-2">{i + 1}</td>
              <td className="border p-2">{bt.name}</td>
              <td className="border p-2 space-x-2">
                <button onClick={() => handleEdit(bt)} className="bg-blue-500 text-white px-2 rounded">Edit</button>
                <button onClick={() => handleDelete(bt._id)} className="bg-red-500 text-white px-2 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BusinessTypes;
