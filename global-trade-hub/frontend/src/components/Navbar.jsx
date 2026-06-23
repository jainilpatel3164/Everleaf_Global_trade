import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { RouteMark } from './RouteMotif.jsx';

const NAV_BY_ROLE = {
  exporter: [
    { to: '/exporter', label: 'Dashboard' },
    { to: '/exporter/company', label: 'Company' },
    { to: '/exporter/products', label: 'Products' },
    { to: '/exporter/rfqs', label: 'Inquiries' },
    { to: '/messages', label: 'Messages' },
  ],
  importer: [
    { to: '/importer', label: 'Dashboard' },
    { to: '/products', label: 'Browse Products' },
    { to: '/importer/rfqs', label: 'My RFQs' },
    { to: '/messages', label: 'Messages' },
    { to: '/tools', label: 'Trade Tools' },
  ],
  admin: [
    { to: '/admin', label: 'Dashboard' },
    { to: '/admin/companies', label: 'Companies' },
    { to: '/admin/products', label: 'Products' },
    { to: '/admin/users', label: 'Users' },
  ],
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const links = user ? NAV_BY_ROLE[user.role] || [] : [];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-navy-900/8 bg-sand/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <RouteMark className="h-7 w-7" />
          <span className="font-display text-lg font-bold tracking-tight text-navy-950">
            Global Trade Hub
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to.split('/').length <= 2}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-navy-900 text-white'
                    : 'text-navy-700 hover:bg-navy-900/5'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="text-sm text-navy-700/80">
                {user.name} <span className="text-navy-700/40">·</span>{' '}
                <span className="capitalize">{user.role}</span>
              </span>
              <button onClick={handleLogout} className="btn-outline !px-3 !py-1.5 text-xs">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-outline !px-3 !py-1.5 text-xs">
                Log in
              </Link>
              <Link to="/register" className="btn-primary !px-3 !py-1.5 text-xs">
                Get started
              </Link>
            </>
          )}
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center rounded-md border border-navy-900/15 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className="text-lg">{open ? '✕' : '☰'}</span>
        </button>
      </div>

      {open && (
        <div className="border-t border-navy-900/8 bg-sand px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-medium ${
                    isActive ? 'bg-navy-900 text-white' : 'text-navy-700'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            {user ? (
              <button onClick={handleLogout} className="btn-outline mt-2 w-full">
                Log out
              </button>
            ) : (
              <div className="mt-2 flex flex-col gap-2">
                <Link to="/login" className="btn-outline w-full" onClick={() => setOpen(false)}>
                  Log in
                </Link>
                <Link to="/register" className="btn-primary w-full" onClick={() => setOpen(false)}>
                  Get started
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
