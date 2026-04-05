import React from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/admin', label: '📊 Dashboard', end: true },
  { to: '/admin/products', label: '📦 Products' },
  { to: '/admin/orders', label: '🛒 Orders' },
  { to: '/admin/users', label: '👥 Users' },
  { to: '/admin/reports', label: '📈 Reports' },
  { to: '/admin/refunds', label: '💰 Refunds' },
  { to: '/admin/disputes', label: '⚖️ Disputes' },
  { to: '/admin/chat', label: '💬 Group Chat' },
  { to: '/admin/support', label: '🎧 Support Inbox' },
];

export default function AdminSidebar() {
  return (
    <aside className="w-56 bg-surface border-r min-h-screen flex flex-col py-6">
      <div className="px-4 mb-6 font-bold text-primary text-lg">Admin Panel</div>
      <nav className="flex flex-col gap-1 px-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive ? 'bg-primary text-white' : 'text-text hover:bg-primary/10'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
