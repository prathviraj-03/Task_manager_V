import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { adminAPI } from '../../../api/admin';
import { getErrorMsg, formatDate, getInitials } from '../../../utils/helpers';
import Navbar from '../../../components/layout/Navbar';
import Loader from '../../../components/common/Loader';
import Button from '../../../components/common/Button';
import StatsCard from '../../stats/components/StatsCard';
import toast from 'react-hot-toast';

import {
  HiOutlineUsers,
  HiOutlineClipboardList,
  HiOutlineTrash,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
} from 'react-icons/hi';

const roleBadge = {
  admin: 'bg-primary/10 text-primary',
  user:  'bg-bg-elevated text-text-muted',
};
const statusBadge = {
  'todo':        'bg-primary/10 text-primary',
  'in-progress': 'bg-warning/10 text-warning',
  'done':        'bg-success/10 text-success',
};
const priorityBadge = {
  low:    'bg-success/10 text-success',
  medium: 'bg-warning/10 text-warning',
  high:   'bg-danger/10 text-danger',
};

const AdminDashboard = () => {
  const { onMenuToggle } = useOutletContext();

  const [users, setUsers]           = useState([]);
  const [tasks, setTasks]           = useState([]);
  const [loading, setLoading]       = useState(true);
  const [tab, setTab]               = useState('users'); // users | tasks
  const [taskPage, setTaskPage]     = useState({ page: 1, limit: 10, total: 0, totalPages: 1 });

  /* Load users once + first page of tasks */
  useEffect(() => {
    const load = async () => {
      try {
        const [uRes, tRes] = await Promise.all([
          adminAPI.getUsers(),
          adminAPI.getAllTasks({ page: 1, limit: 10 }),
        ]);
        setUsers(uRes.data.data || []);
        setTasks(tRes.data.data || []);
        if (tRes.data.pagination) setTaskPage(tRes.data.pagination);
      } catch (err) {
        toast.error(getErrorMsg(err));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  /* Fetch a specific page of tasks */
  const goToTaskPage = async (page) => {
    try {
      const { data: res } = await adminAPI.getAllTasks({ page, limit: taskPage.limit });
      setTasks(res.data || []);
      if (res.pagination) setTaskPage(res.pagination);
    } catch (err) {
      toast.error(getErrorMsg(err));
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Permanently delete this user?')) return;
    try {
      await adminAPI.deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      toast.success('User deleted');
    } catch (err) {
      toast.error(getErrorMsg(err));
    }
  };

  if (loading) return <Loader size="lg" text="Loading admin data…" />;

  return (
    <>
      <Navbar title="Admin Panel" subtitle="Platform management" onMenuClick={onMenuToggle} />

      <div className="py-6 px-8 pb-10 max-w-[1320px] mx-auto max-md:p-4">
        {/* quick stats */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 mb-7">
          <StatsCard icon={<HiOutlineUsers />}         label="Total Users" value={users.length} color="primary" />
          <StatsCard icon={<HiOutlineClipboardList />} label="Total Tasks" value={tasks.length} color="info" />
        </div>

        {/* tabs */}
        <div className="flex gap-1 bg-bg-elevated rounded-xl p-1 mb-6 w-fit">
          <button className={`py-2 px-5 border-none rounded-[10px] text-sm font-semibold cursor-pointer transition-all duration-150 ${tab === 'users' ? 'bg-primary text-white shadow-[0_2px_8px_rgba(99,102,241,0.25)]' : 'bg-transparent text-text-muted'}`} onClick={() => setTab('users')}>
            Users ({users.length})
          </button>
          <button className={`py-2 px-5 border-none rounded-[10px] text-sm font-semibold cursor-pointer transition-all duration-150 ${tab === 'tasks' ? 'bg-primary text-white shadow-[0_2px_8px_rgba(99,102,241,0.25)]' : 'bg-transparent text-text-muted'}`} onClick={() => setTab('tasks')}>
            All Tasks ({taskPage.total})
          </button>
        </div>

        {/* Users table */}
        {tab === 'users' && (
          <div className="overflow-x-auto border border-border-custom rounded-2xl bg-card">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="text-left py-3.5 px-[18px] text-xs font-bold uppercase tracking-[0.6px] text-text-muted bg-bg-elevated border-b border-border-custom">User</th>
                  <th className="text-left py-3.5 px-[18px] text-xs font-bold uppercase tracking-[0.6px] text-text-muted bg-bg-elevated border-b border-border-custom">Email</th>
                  <th className="text-left py-3.5 px-[18px] text-xs font-bold uppercase tracking-[0.6px] text-text-muted bg-bg-elevated border-b border-border-custom">Role</th>
                  <th className="text-left py-3.5 px-[18px] text-xs font-bold uppercase tracking-[0.6px] text-text-muted bg-bg-elevated border-b border-border-custom">Joined</th>
                  <th className="text-left py-3.5 px-[18px] text-xs font-bold uppercase tracking-[0.6px] text-text-muted bg-bg-elevated border-b border-border-custom"></th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-bg-elevated [&:last-child_td]:border-b-0">
                    <td className="py-3.5 px-[18px] text-sm text-text-primary border-b border-border-custom">
                      <div className="flex items-center gap-2.5 font-semibold">
                        <span className="w-[34px] h-[34px] rounded-[10px] bg-gradient-to-br from-primary to-primary-dark text-white grid place-items-center text-[13px] font-bold shrink-0">{getInitials(u.name)}</span>
                        {u.name}
                      </div>
                    </td>
                    <td className="py-3.5 px-[18px] text-sm text-text-primary border-b border-border-custom">{u.email}</td>
                    <td className="py-3.5 px-[18px] text-sm text-text-primary border-b border-border-custom"><span className={`text-xs font-semibold py-[3px] px-2.5 rounded-[20px] capitalize ${roleBadge[u.role] || ''}`}>{u.role}</span></td>
                    <td className="py-3.5 px-[18px] text-sm text-text-primary border-b border-border-custom">{formatDate(u.created_at)}</td>
                    <td className="py-3.5 px-[18px] text-sm text-text-primary border-b border-border-custom">
                      <Button size="sm" variant="danger" icon={<HiOutlineTrash />} onClick={() => handleDeleteUser(u.id)}>
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tasks table */}
        {tab === 'tasks' && (
          <div className="overflow-x-auto border border-border-custom rounded-2xl bg-card">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="text-left py-3.5 px-[18px] text-xs font-bold uppercase tracking-[0.6px] text-text-muted bg-bg-elevated border-b border-border-custom">Title</th>
                  <th className="text-left py-3.5 px-[18px] text-xs font-bold uppercase tracking-[0.6px] text-text-muted bg-bg-elevated border-b border-border-custom">Status</th>
                  <th className="text-left py-3.5 px-[18px] text-xs font-bold uppercase tracking-[0.6px] text-text-muted bg-bg-elevated border-b border-border-custom">Priority</th>
                  <th className="text-left py-3.5 px-[18px] text-xs font-bold uppercase tracking-[0.6px] text-text-muted bg-bg-elevated border-b border-border-custom">Due</th>
                  <th className="text-left py-3.5 px-[18px] text-xs font-bold uppercase tracking-[0.6px] text-text-muted bg-bg-elevated border-b border-border-custom">User</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((t) => (
                  <tr key={t.id} className="hover:bg-bg-elevated [&:last-child_td]:border-b-0">
                    <td className="py-3.5 px-[18px] text-sm text-text-primary border-b border-border-custom font-semibold max-w-[280px] overflow-hidden text-ellipsis whitespace-nowrap">{t.title}</td>
                    <td className="py-3.5 px-[18px] text-sm text-text-primary border-b border-border-custom"><span className={`text-xs font-semibold py-[3px] px-2.5 rounded-[20px] ${statusBadge[t.status] || ''}`}>{t.status}</span></td>
                    <td className="py-3.5 px-[18px] text-sm text-text-primary border-b border-border-custom"><span className={`text-xs font-semibold py-[3px] px-2.5 rounded-[20px] capitalize ${priorityBadge[t.priority] || ''}`}>{t.priority}</span></td>
                    <td className="py-3.5 px-[18px] text-sm text-text-primary border-b border-border-custom">{formatDate(t.due_date)}</td>
                    <td className="py-3.5 px-[18px] text-sm text-text-primary border-b border-border-custom">
                      <div className="flex items-center gap-2.5 font-semibold">
                        <span className="w-[34px] h-[34px] rounded-[10px] bg-gradient-to-br from-primary to-primary-dark text-white grid place-items-center text-[13px] font-bold shrink-0">{getInitials(t.user_name)}</span>
                        {t.user_name}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            {taskPage.totalPages > 1 && (
              <div className="flex items-center justify-center gap-1.5 py-[18px] px-4 border-t border-border-custom">
                <button
                  className="min-w-[36px] h-9 inline-flex items-center justify-center border-[1.5px] border-border-custom rounded-[10px] bg-card text-text-secondary text-sm font-semibold font-[inherit] cursor-pointer transition-all duration-[180ms] hover:enabled:border-primary hover:enabled:text-primary hover:enabled:bg-primary/[0.06] disabled:opacity-35 disabled:cursor-not-allowed"
                  disabled={taskPage.page <= 1}
                  onClick={() => goToTaskPage(taskPage.page - 1)}
                >
                  <HiOutlineChevronLeft />
                </button>

                {Array.from({ length: taskPage.totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    className={`min-w-[36px] h-9 inline-flex items-center justify-center border-[1.5px] rounded-[10px] text-sm font-semibold font-[inherit] cursor-pointer transition-all duration-[180ms] ${p === taskPage.page ? 'bg-primary text-white border-primary hover:enabled:bg-primary-dark hover:enabled:text-white' : 'border-border-custom bg-card text-text-secondary hover:enabled:border-primary hover:enabled:text-primary hover:enabled:bg-primary/[0.06]'}`}
                    onClick={() => goToTaskPage(p)}
                  >
                    {p}
                  </button>
                ))}

                <button
                  className="min-w-[36px] h-9 inline-flex items-center justify-center border-[1.5px] border-border-custom rounded-[10px] bg-card text-text-secondary text-sm font-semibold font-[inherit] cursor-pointer transition-all duration-[180ms] hover:enabled:border-primary hover:enabled:text-primary hover:enabled:bg-primary/[0.06] disabled:opacity-35 disabled:cursor-not-allowed"
                  disabled={taskPage.page >= taskPage.totalPages}
                  onClick={() => goToTaskPage(taskPage.page + 1)}
                >
                  <HiOutlineChevronRight />
                </button>

                <span className="ml-3 text-[13px] font-medium text-text-muted">Page {taskPage.page} of {taskPage.totalPages}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default AdminDashboard;
