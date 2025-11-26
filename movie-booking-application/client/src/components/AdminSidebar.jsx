import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const links = [
  { to: '/admin', label: 'Dashboard' },
  { to: '/admin/movies', label: 'Movies' },
  { to: '/admin/theatres', label: 'Theatres' },
  { to: '/admin/shows', label: 'Shows' },
  { to: '/admin/bookings', label: 'Bookings' },
];

const AdminSidebar = () => {
  const { pathname } = useLocation();
  return (
    <aside className="bg-blue-100 p-4 min-h-screen w-48">
      <nav className="flex flex-col gap-4">
        {links.map(link => (
          <Link key={link.to} to={link.to} className={`py-2 px-3 rounded ${pathname === link.to ? 'bg-blue-600 text-white' : 'text-blue-900 hover:bg-blue-200'}`}>{link.label}</Link>
        ))}
      </nav>
    </aside>
  );
};

export default AdminSidebar;
