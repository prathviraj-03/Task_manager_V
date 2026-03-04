import { useState } from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import {
  HiOutlinePlus,
  HiOutlineClipboardList,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineExclamation,
  HiOutlineArrowRight,
  HiOutlineCalendar,
} from 'react-icons/hi';
import Navbar from '../../../components/layout/Navbar';
import Button from '../../../components/common/Button';
import Modal from '../../../components/common/Modal';
import StatsCard from '../../stats/components/StatsCard';
import TaskForm from '../components/TaskForm';
import useTasks from '../hooks/useTasks';
import { countByStatus, overdueCount } from '../utils/taskHelpers';
import { formatDate, isOverdue } from '../../../utils/helpers';
import { getErrorMsg } from '../../../utils/helpers';
import toast from 'react-hot-toast';

const priorityBadge = {
  low:    'bg-success/10 text-success',
  medium: 'bg-warning/10 text-warning',
  high:   'bg-danger/10 text-danger',
};

const statusPill = {
  'todo':        'bg-primary/10 text-primary',
  'in-progress': 'bg-warning/10 text-warning',
  'done':        'bg-success/10 text-success',
};

const statusDotColor = {
  'todo':        'bg-primary',
  'in-progress': 'bg-warning',
  'done':        'bg-success',
};

const statusAccentBorder = {
  'todo':        'border-l-primary',
  'in-progress': 'border-l-warning',
  'done':        'border-l-success',
};

const Dashboard = () => {
  const { onMenuToggle } = useOutletContext();
  const navigate = useNavigate();
  const { tasks, loading, createTask } = useTasks();

  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving]       = useState(false);

  /* derived */
  const counts  = countByStatus(tasks);
  const overdue = overdueCount(tasks);
  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 5);

  const completionRate = tasks.length
    ? Math.round((counts.done / tasks.length) * 100)
    : 0;

  /* handlers */
  const openCreate = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  const handleSubmit = async (form) => {
    setSaving(true);
    try {
      await createTask(form);
      closeModal();
    } catch (err) {
      toast.error(getErrorMsg(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Navbar title="Dashboard" subtitle="Welcome back! Here's your overview" onMenuClick={onMenuToggle} />

      <div className="py-6 px-8 pb-10 max-w-[1320px] mx-auto max-md:p-4">

        {/* ─── Hero CTA ─── */}
        <div className="flex items-center justify-between bg-gradient-to-br from-primary to-[#818cf8] rounded-[20px] py-8 px-9 mb-7 text-white gap-6 max-md:flex-col max-md:text-center max-md:p-6">
          <div>
            <h2 className="text-[22px] font-bold mb-1.5">What will you accomplish today?</h2>
            <p className="text-sm opacity-85 max-w-[420px] leading-relaxed max-md:max-w-full">Stay organized and boost your productivity. Create a task and get started.</p>
          </div>
          <button className="flex items-center gap-3 bg-white text-primary border-none rounded-2xl py-4 px-7 font-[inherit] text-[15px] font-bold cursor-pointer transition-all duration-[250ms] ease-in-out shadow-[0_4px_20px_rgba(0,0,0,0.12)] whitespace-nowrap shrink-0 hover:-translate-y-[3px] hover:scale-[1.03] hover:shadow-[0_8px_32px_rgba(0,0,0,0.18)] active:translate-y-0 active:scale-[0.98] max-md:w-full max-md:justify-center" onClick={openCreate}>
            <span className="w-10 h-10 rounded-xl bg-primary text-white grid place-items-center text-[22px] transition-colors duration-200"><HiOutlinePlus /></span>
            <span>Add New Task</span>
          </button>
        </div>

        {/* ─── Stats Row ─── */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 mb-7">
          <StatsCard icon={<HiOutlineClipboardList />} label="Total Tasks"  value={tasks.length}          color="primary" />
          <StatsCard icon={<HiOutlineClock />}         label="In Progress"  value={counts['in-progress']} color="warning" />
          <StatsCard icon={<HiOutlineCheckCircle />}   label="Completed"    value={counts.done}           color="success" />
          <StatsCard icon={<HiOutlineExclamation />}   label="Overdue"      value={overdue}               color="danger" />
        </div>

        {/* ─── Progress Ring ─── */}
        <div className="mb-7">
          <div className="flex items-center gap-6 bg-card border border-border-custom rounded-2xl py-6 px-7">
            <div className="relative w-[100px] h-[100px] shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle className="fill-none stroke-bg-elevated" cx="60" cy="60" r="52" strokeWidth="10" />
                <circle
                  className="fill-none stroke-primary"
                  cx="60" cy="60" r="52"
                  strokeWidth="10"
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: `${2 * Math.PI * 52}`,
                    strokeDashoffset: `${2 * Math.PI * 52 * (1 - completionRate / 100)}`,
                    transition: 'stroke-dashoffset 0.8s ease',
                  }}
                />
              </svg>
              <span className="absolute inset-0 grid place-items-center text-xl font-bold text-primary">{completionRate}%</span>
            </div>
            <div>
              <h3 className="text-base font-semibold text-text-primary mb-1">Completion Rate</h3>
              <p className="text-[13px] text-text-muted">{counts.done} of {tasks.length} tasks completed</p>
            </div>
          </div>
        </div>

        {/* ─── Recent Tasks ─── */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-text-primary m-0">Recent Tasks</h2>
          <button className="flex items-center gap-1.5 bg-none border-none font-[inherit] text-[13px] font-semibold text-primary cursor-pointer transition-[gap] duration-200 hover:gap-2.5" onClick={() => navigate('/tasks')}>
            View All <HiOutlineArrowRight />
          </button>
        </div>

        {loading ? (
          <p className="text-text-muted text-sm text-center p-8">Loading tasks…</p>
        ) : recentTasks.length === 0 ? (
          <div className="text-center py-12 px-6">
            <span className="text-[48px] block mb-2">📋</span>
            <p className="text-text-muted text-sm">No tasks yet — create your first one!</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            {recentTasks.map((t) => (
              <div key={t.id} className={`flex items-center justify-between gap-4 bg-card border border-border-custom rounded-[14px] py-4 px-5 transition-all duration-200 ease-in-out border-l-4 ${statusAccentBorder[t.status] || 'border-l-transparent'} hover:shadow-[var(--shadow-md)] hover:translate-x-0.5 max-md:flex-col max-md:items-start max-md:gap-2.5`}>
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${statusDotColor[t.status] || ''}`} />
                  <div>
                    <h4 className="text-sm font-semibold text-text-primary mb-1 whitespace-nowrap overflow-hidden text-ellipsis max-w-[300px] max-md:max-w-[200px]">{t.title}</h4>
                    <span className={`text-[11px] font-bold uppercase tracking-[0.4px] py-0.5 px-2 rounded-full ${priorityBadge[t.priority] || ''}`}>{t.priority}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0 max-md:w-full max-md:justify-between">
                  {t.due_date && (
                    <span className={`flex items-center gap-1 text-xs ${isOverdue(t.due_date) && t.status !== 'done' ? 'text-danger font-semibold' : 'text-text-muted'}`}>
                      <HiOutlineCalendar /> {formatDate(t.due_date)}
                    </span>
                  )}
                  <span className={`text-[11px] font-bold py-1 px-3 rounded-full whitespace-nowrap ${statusPill[t.status] || ''}`}>
                    {t.status === 'in-progress' ? 'In Progress' : t.status === 'todo' ? 'To Do' : 'Done'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create modal */}
      <Modal open={modalOpen} onClose={closeModal} title="New Task">
        <TaskForm initial={null} onSubmit={handleSubmit} onCancel={closeModal} loading={saving} />
      </Modal>
    </>
  );
};

export default Dashboard;
