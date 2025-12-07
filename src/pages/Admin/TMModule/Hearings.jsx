// src/pages/Admin/TMModule/Hearings.jsx
import React, { useState, useEffect } from 'react';
import api from '../../../api/api';

const Hearings = () => {
  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState('');
  const [date, setDate] = useState('');
  const [remarks, setRemarks] = useState('');
  const [hearings, setHearings] = useState([]);

  const fetchApplications = async () => {
    try {
      const res = await api.get('/tm-applications');
      setApplications(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch applications');
    }
  };

  const fetchHearings = async () => {
    try {
      const res = await api.get('/hearings');
      setHearings(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch hearings');
    }
  };

  useEffect(() => {
    fetchApplications();
    fetchHearings();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedApp || !date) return alert('Select application and date');

    try {
      await api.post('/hearings', { applicationId: selectedApp, date, remarks });
      alert('Hearing added');
      setDate('');
      setRemarks('');
      fetchHearings();
    } catch (err) {
      console.error(err);
      alert('Failed to add hearing');
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Hearings</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md mb-4">
        <select
          value={selectedApp}
          onChange={(e) => setSelectedApp(e.target.value)}
          className="border p-2 rounded"
          required
        >
          <option value="">Select Application</option>
          {applications.map(app => (
            <option key={app._id} value={app._id}>{app.trademark}</option>
          ))}
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <input
          type="text"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          placeholder="Remarks"
          className="border p-2 rounded"
        />

        <button type="submit" className="bg-yellow-500 text-white px-4 py-2 rounded">Add Hearing</button>
      </form>

      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">#</th>
            <th className="border p-2">Application</th>
            <th className="border p-2">Date</th>
            <th className="border p-2">Remarks</th>
          </tr>
        </thead>
        <tbody>
          {hearings.map((h, i) => (
            <tr key={h._id}>
              <td className="border p-2">{i + 1}</td>
              <td className="border p-2">{applications.find(a => a._id === h.applicationId)?.trademark}</td>
              <td className="border p-2">{h.date}</td>
              <td className="border p-2">{h.remarks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Hearings;
