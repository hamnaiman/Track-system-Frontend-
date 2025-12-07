// src/pages/Admin/Setups/Classes.jsx
import React, { useState, useEffect } from 'react';
import api from '../../../api/api';

const Classes = () => {
  const [classes, setClasses] = useState([]);
  const [classNumber, setClassNumber] = useState('');
  const [description, setDescription] = useState('');
  const [editId, setEditId] = useState(null);

  // Fetch classes
  const fetchClasses = async () => {
    try {
      const res = await api.get('/classes');
      setClasses(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch classes');
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  // Add / Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!classNumber || !description) return alert('Class number and description required');

    try {
      if (editId) {
        await api.put(`/classes/${editId}`, { classNumber, description });
        setEditId(null);
      } else {
        await api.post('/classes', { classNumber, description });
      }
      setClassNumber('');
      setDescription('');
      fetchClasses();
    } catch (err) {
      console.error(err);
      alert('Failed to save class');
    }
  };

  // Edit
  const handleEdit = (cls) => {
    setClassNumber(cls.classNumber);
    setDescription(cls.description);
    setEditId(cls._id);
  };

  // Delete
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure to delete?')) return;
    try {
      await api.delete(`/classes/${id}`);
      fetchClasses();
    } catch (err) {
      console.error(err);
      alert('Failed to delete class');
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Class Setup</h2>

      <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
        <input
          type="number"
          value={classNumber}
          onChange={(e) => setClassNumber(e.target.value)}
          placeholder="Class Number"
          className="border p-2 rounded"
          required
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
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
            <th className="border p-2">Class Number</th>
            <th className="border p-2">Description</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {classes.map((cls, i) => (
            <tr key={cls._id}>
              <td className="border p-2">{i + 1}</td>
              <td className="border p-2">{cls.classNumber}</td>
              <td className="border p-2">{cls.description}</td>
              <td className="border p-2 space-x-2">
                <button onClick={() => handleEdit(cls)} className="bg-blue-500 text-white px-2 rounded">Edit</button>
                <button onClick={() => handleDelete(cls._id)} className="bg-red-500 text-white px-2 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Classes;
