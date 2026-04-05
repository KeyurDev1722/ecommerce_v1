import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../context/ThemeContext';

export default function Account() {
  const { user, logout } = useAuth();
  const { theme, switchTheme, themes } = useTheme();

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Account</h1>
      <div className="bg-surface rounded-xl p-6 space-y-4">
        <div>
          <label className="text-sm opacity-60">Name</label>
          <p className="font-medium">{user?.name}</p>
        </div>
        <div>
          <label className="text-sm opacity-60">Email</label>
          <p className="font-medium">{user?.email}</p>
        </div>
        <div>
          <label className="text-sm opacity-60">Role</label>
          <p className="font-medium capitalize">{user?.role}</p>
        </div>
        <div>
          <label className="block text-sm opacity-60 mb-1">Theme</label>
          <select
            value={theme}
            onChange={(e) => switchTheme(e.target.value)}
            className="border rounded-lg px-3 py-2"
          >
            {Object.entries(themes).map(([id, t]) => (
              <option key={id} value={id}>{t.name}</option>
            ))}
          </select>
        </div>
        <button onClick={logout} className="bg-red-500 text-white px-6 py-2 rounded-lg hover:opacity-90">
          Logout
        </button>
      </div>
    </div>
  );
}
