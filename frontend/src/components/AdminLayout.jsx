import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { WorkspaceTopbar } from './Navbar';

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar
        mode="admin"
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="app-main">
        <WorkspaceTopbar
          isAdmin={true}
          onMenuToggle={() => setSidebarOpen((prev) => !prev)}
        />
        <main className="app-content animate-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
