import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';

const AppLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-bg">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="flex-1 ml-[260px] min-h-screen overflow-x-hidden max-md:ml-0">
        <Outlet context={{ onMenuToggle: () => setSidebarOpen((o) => !o) }} />
      </main>
    </div>
  );
};

export default AppLayout;
