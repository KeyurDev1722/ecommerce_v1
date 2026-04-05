import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';
import ThemeSwitcher from './ThemeSwitcher';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  return (
    <nav className="bg-primary text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="text-xl font-bold">
          {import.meta.env.VITE_APP_NAME || 'Store'}
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/shop" className="hover:opacity-80">Shop</Link>

          {user ? (
            <>
              <Link to="/my-orders" className="hover:opacity-80">Orders</Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="hover:opacity-80">Admin</Link>
              )}
              {user.role === 'vendor' && (
                <Link to="/vendor/products" className="hover:opacity-80">Vendor</Link>
              )}
              <Link to="/account" className="hover:opacity-80">{user.name}</Link>
              <button onClick={() => { logout(); navigate('/'); }} className="hover:opacity-80">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:opacity-80">Login</Link>
              <Link to="/register" className="hover:opacity-80">Register</Link>
            </>
          )}

          <Link to="/cart" className="relative hover:opacity-80">
            🛒
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>

          <ThemeSwitcher />
        </div>
      </div>
    </nav>
  );
}
