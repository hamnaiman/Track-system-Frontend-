// src/pages/Admin/Setups/Users.jsx
import React, { useEffect, useState } from 'react';
import api from '../../../api/api';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ userId: '', password: '', role: 'admin' });
  const [editId, setEditId] = useState(null);

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data);
    } catch (err) { console.error(err); alert('Failed to fetch users'); }
  };

  const handleChange = (e) => { setFormData({ ...formData, [e.target.name]: e.target.value }); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(`/users/${editId}`, formData);
        setEditId(null);
      } else {
        await api.post('/users', formData);
      }
      setFormData({ userId: '', password: '', role: 'admin' });
      fetchUsers();
    } catch (err) { console.error(err); alert('Failed to save user'); }
  };

  const handleEdit = (user) => { setFormData({ userId: user.userId, password: '', role: user.role }); setEditId(user._id); };
  const handleDelete = async (id) => { if (!window.confirm('Delete this user?')) return; try { await api.delete(`/users/${id}`); fetchUsers(); } catch (err) { console.error(err); alert('Failed to delete'); } };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Users</h2>
      <form onSubmit={handleSubmit} className="mb-4 space-x-2">
        <input type="text" name="userId" value={formData.userId} onChange={handleChange} placeholder="User ID" className="p-2 border rounded" required />
        <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Password" className="p-2 border rounded" required={!editId} />
        <select name="role" value={formData.role} onChange={handleChange} className="p-2 border rounded">
          <option value="admin">Admin</option>
          <option value="user">User</option>
          <option value="agent">Agent</option>
        </select>
        <button type="submit" className="bg-yellow-500 text-white px-4 py-2 rounded">{editId ? 'Update' : 'Add'}</button>
      </form>
      <table className="w-full border-collapse border border-gray-300">
        <thead><tr className="bg-gray-100"><th className="border px-2 py-1">User ID</th><th className="border px-2 py-1">Role</th><th className="border px-2 py-1">Actions</th></tr></thead>
        <tbody>
          {users.map(user => (
            <tr key={user._id} className="hover:bg-gray-50">
              <td className="border px-2 py-1">{user.userId}</td>
              <td className="border px-2 py-1">{user.role}</td>
              <td className="border px-2 py-1 space-x-2">
                <button onClick={() => handleEdit(user)} className="bg-yellow-500 text-white px-2 py-1 rounded">Edit</button>
                <button onClick={() => handleDelete(user._id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;