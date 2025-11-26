import React from 'react';
import AdminSidebar from '../components/AdminSidebar';

const AdminLayout = ({ children }) => (
  <div className="flex min-h-screen">
    <AdminSidebar />
    <div className="flex-1 p-8">{children}</div>
  </div>
);

export default AdminLayout;
