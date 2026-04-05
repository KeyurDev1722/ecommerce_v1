import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-surface border-t mt-auto py-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-3 gap-8 text-sm text-text">
        <div>
          <h3 className="font-semibold mb-2">{import.meta.env.VITE_APP_NAME || 'Store'}</h3>
          <p className="opacity-70">Your one-stop shop for everything.</p>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-1 opacity-70">
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/my-orders">My Orders</Link></li>
            <li><Link to="/account">Account</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Support</h3>
          <ul className="space-y-1 opacity-70">
            <li><Link to="/track/:orderId">Track Order</Link></li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs opacity-50 mt-6">
        © {new Date().getFullYear()} {import.meta.env.VITE_APP_NAME || 'Store'}. All rights reserved.
      </div>
    </footer>
  );
}
