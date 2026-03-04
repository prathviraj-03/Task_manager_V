import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../modules/auth/hooks/useAuth';
import {
  HiOutlineViewGrid,
  HiOutlineClipboardList,
  HiOutlineChartBar,
  HiOutlineUsers,
  HiOutlineLogout,
  HiOutlineX,
} from 'react-icons/hi';
import Modal from '../common/Modal';
import Button from '../common/Button';

const NAV = [
  { to: '/dashboard',   icon: <HiOutlineViewGrid />,      label: 'Dashboard' },
  { to: '/tasks',        icon: <HiOutlineClipboardList />, label: 'My Tasks' },
  { to: '/stats',        icon: <HiOutlineChartBar />,      label: 'Statistics' },
];

const ADMIN_NAV = [
  { to: '/admin/users',  icon: <HiOutlineUsers />,         label: 'Users' },
  { to: '/admin/tasks',  icon: <HiOutlineClipboardList />, label: 'All Tasks' },
];

const Sidebar = ({ open, onClose }) => {
  const { user, isAdmin, logout } = useAuth();
  const location = useLocation();
  const [showLogout, setShowLogout] = useState(false);

  /* Close sidebar on route change (mobile) */
  useEffect(() => {
    onClose();
  }, [location.pathname]);

  return (
    <>
      {/* mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-[150] md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`w-[260px] h-screen bg-sidebar border-r border-border-custom flex flex-col fixed top-0 left-0 z-[200] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] max-md:-translate-x-full ${
          open ? 'max-md:!translate-x-0' : ''
        }`}
      >
        {/* brand */}
        <div className="flex items-center gap-3 pt-6 px-5 pb-5 border-b border-border-custom">
          <div className="w-[42px] h-[42px] rounded-[14px] bg-primary text-white grid place-items-center text-xl font-extrabold">T</div>
          <span className="text-[22px] font-bold text-text-primary">TaskPro</span>
          <button className="hidden max-md:flex items-center justify-center w-8 h-8 rounded-lg ml-auto bg-none border-none text-xl text-text-muted cursor-pointer transition-colors duration-150 hover:bg-danger/10 hover:text-danger" onClick={onClose}><HiOutlineX /></button>
        </div>

        {/* nav */}
        <nav className="flex-1 py-4 px-3 overflow-y-auto">
          <span className="block text-[11px] font-bold tracking-[1.2px] text-text-muted px-3 mb-2">MENU</span>
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => `flex items-center gap-3 py-2.5 px-3.5 rounded-xl text-sm font-medium transition-all duration-150 ease-in-out mb-0.5 no-underline ${isActive ? 'bg-primary text-white shadow-[0_4px_14px_rgba(99,102,241,0.3)]' : 'text-text-secondary hover:bg-bg-elevated hover:text-text-primary'}`} onClick={onClose}>
              <span className="text-xl flex">{n.icon}</span>{n.label}
            </NavLink>
          ))}

          {isAdmin && (
            <>
              <span className="block text-[11px] font-bold tracking-[1.2px] text-text-muted px-3 mt-4 mb-2">ADMIN</span>
              {ADMIN_NAV.map((n) => (
                <NavLink key={n.to} to={n.to} className={({ isActive }) => `flex items-center gap-3 py-2.5 px-3.5 rounded-xl text-sm font-medium transition-all duration-150 ease-in-out mb-0.5 no-underline ${isActive ? 'bg-primary text-white shadow-[0_4px_14px_rgba(99,102,241,0.3)]' : 'text-text-secondary hover:bg-bg-elevated hover:text-text-primary'}`} onClick={onClose}>
                  <span className="text-xl flex">{n.icon}</span>{n.label}
                </NavLink>
              ))}
            </>
          )}
        </nav>

        {/* footer */}
        <div className="p-4 border-t border-border-custom">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark text-white grid place-items-center font-bold text-base">{user?.name?.charAt(0).toUpperCase()}</div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-text-primary">{user?.name}</span>
              <span className="text-xs text-text-muted capitalize">{user?.role}</span>
            </div>
          </div>
          <button className="flex items-center gap-2 w-full py-2.5 px-3.5 border-none rounded-xl bg-danger-bg text-danger text-sm font-medium cursor-pointer transition-all duration-150 ease-in-out hover:bg-danger hover:text-white" onClick={() => setShowLogout(true)}>
            <HiOutlineLogout /> Logout
          </button>
        </div>
      </aside>

      {/* Logout confirmation popup */}
      <Modal open={showLogout} onClose={() => setShowLogout(false)} title="Confirm Logout" size="sm">
        <div className="text-center py-2">
          <p className="text-[15px] text-text-secondary mb-6">Are you sure you want to logout?</p>
          <div className="flex gap-3 justify-center">
            <Button variant="secondary" onClick={() => setShowLogout(false)}>Cancel</Button>
            <Button variant="danger" onClick={logout}>Logout</Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default Sidebar;
