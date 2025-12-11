'use client';

import { useEffect, useState } from 'react';

export default function Admin() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Simple check: in real app, verify JWT token
    const token = localStorage.getItem('token');
    if (token) setIsAdmin(true);
  }, []);

  if (!isAdmin) return <div className="min-h-screen bg-black text-white flex items-center justify-center">Access Denied</div>;

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-8">Admin Panel</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gray-800 p-4 rounded">
          <h2 className="text-xl mb-4">Users</h2>
          <p>Manage users here.</p>
        </div>
        <div className="bg-gray-800 p-4 rounded">
          <h2 className="text-xl mb-4">Games</h2>
          <p>View game stats.</p>
        </div>
      </div>
    </div>
  );
}