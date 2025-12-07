// src/pages/Admin/Reports/TMReport.jsx
import React, { useState, useEffect } from 'react';
import api from '../../../api/api';

const TMReport = () => {
  const [applications, setApplications] = useState([]);
  const [filteredApps, setFilteredApps] = useState([]);
  const [search, setSearch] = useState('');

  // Fetch all applications for report
  const fetchApplications = async () => {
    try {
      const res = await api.get('/tm-applications');
      setApplications(res.data);
      setFilteredApps(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch applications');
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // Search/filter
  useEffect(() => {
    const filtered = applications.filter(app =>
      app.trademark.toLowerCase().includes(search.toLowerCase()) ||
      app.customerCode.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredApps(filtered);
  }, [search, applications]);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Trademark Report</h2>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by Trademark or Customer Code"
        className="border p-2 rounded mb-4 w-full max-w-md"
      />

      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">#</th>
            <th className="border p-2">Customer Code</th>
            <th className="border p-2">Trademark</th>
            <th className="border p-2">Class</th>
            <th className="border p-2">Created At</th>
          </tr>
        </thead>
        <tbody>
          {filteredApps.map((app, i) => (
            <tr key={app._id}>
              <td className="border p-2">{i + 1}</td>
              <td className="border p-2">{app.customerCode}</td>
              <td className="border p-2">{app.trademark}</td>
              <td className="border p-2">{app.classNumber}</td>
              <td className="border p-2">{new Date(app.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TMReport;
