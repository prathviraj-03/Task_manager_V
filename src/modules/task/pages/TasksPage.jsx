import { useState, useRef, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  HiOutlinePlus,
  HiOutlineCalendar,
  HiOutlinePencil,
  HiOutlineTrash,
  HiOutlineChevronDown,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
} from 'react-icons/hi';
import Navbar from '../../../components/layout/Navbar';
import Button from '../../../components/common/Button';
import Modal from '../../../components/common/Modal';
import ConfirmModal from '../../../components/common/ConfirmModal';
import Loader from '../../../components/common/Loader';
import TaskForm from '../components/TaskForm';
import TaskFilters from '../components/TaskFilters';
import useTasks from '../hooks/useTasks';
import { filterTasks } from '../utils/taskHelpers';
import { formatDate, isOverdue } from '../../../utils/helpers';
import { getErrorMsg } from '../../../utils/helpers';
import toast from 'react-hot-toast';

/* colour maps */
const pillBg = {
  'todo':        'bg-primary/10 text-primary',
  'in-progress': 'bg-warning/10 text-warning',
  'done':        'bg-success/10 text-success',
};
const dotBg = {
  'todo': 'bg-primary', 'in-progress': 'bg-warning', 'done': 'bg-success',
};
const badgeBg = {
  high:   'bg-danger/10 text-danger',
  medium: 'bg-warning/10 text-warning',
  low:    'bg-success/10 text-success',
};
const badgeDot = {
  high: 'bg-danger', medium: 'bg-warning', low: 'bg-success',
};

/* ── Inline Status Pill Dropdown ── */
const STATUS_LIST = [
  { value: 'todo',        label: 'To Do',       dot: 'bg-primary' },
  { value: 'in-progress', label: 'In Progress',  dot: 'bg-warning' },
  { value: 'done',        label: 'Done',         dot: 'bg-success' },
];

const StatusPill = ({ status, onChange }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = STATUS_LIST.find((s) => s.value === status) || STATUS_LIST[0];

  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  return (
    <div className="relative inline-block" ref={ref}>
      <button
        type="button"
        className={`inline-flex items-center gap-2 py-1.5 px-3.5 rounded-[20px] border-none cursor-pointer font-[inherit] text-xs font-bold transition-all duration-200 whitespace-nowrap hover:shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:-translate-y-px ${pillBg[status] || ''}`}
        onClick={() => setOpen(!open)}
      >
        <span className={`w-2 h-2 rounded-full shrink-0 ${dotBg[status] || ''}`} />
        <span>{current.label}</span>
        <HiOutlineChevronDown className={`text-sm transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul className="absolute top-[calc(100%+6px)] left-1/2 -translate-x-1/2 bg-card border border-border-custom rounded-[14px] shadow-[0_10px_32px_rgba(0,0,0,0.12)] list-none p-1.5 z-50 min-w-[150px] animate-[tl-dd-in_0.15s_ease]">
          {STATUS_LIST.map((s) => (
            <li
              key={s.value}
              className={`flex items-center gap-2.5 py-2 px-3.5 rounded-[10px] text-[13px] font-medium text-text-secondary cursor-pointer transition-all duration-[120ms] whitespace-nowrap hover:bg-bg-elevated hover:text-text-primary ${s.value === status ? 'bg-primary/[0.08] !text-primary !font-semibold' : ''}`}
              onClick={() => { onChange(s.value); setOpen(false); }}
            >
              <span className={`w-2 h-2 rounded-full shrink-0 ${s.dot}`} />
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const TasksPage = () => {
  const { onMenuToggle } = useOutletContext();
  const { tasks, loading, pagination, goToPage, createTask, updateTask, deleteTask } = useTasks();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing]     = useState(null);
  const [saving, setSaving]       = useState(false);
  const [filters, setFilters]     = useState({ search: '', status: '', priority: '' });
  const [deleteId, setDeleteId]   = useState(null);
  const [deleting, setDeleting]   = useState(false);

  const visible = filterTasks(tasks, filters);

  /* handlers */
  const openCreate = () => { setEditing(null); setModalOpen(true); };
  const openEdit   = (task) => { setEditing(task); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditing(null); };

  const handleSubmit = async (form) => {
    setSaving(true);
    try {
      if (editing) {
        await updateTask(editing.id, form);
      } else {
        await createTask(form);
      }
      closeModal();
    } catch (err) {
      toast.error(getErrorMsg(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (id) => setDeleteId(id);
  const closeConfirm  = () => { setDeleteId(null); setDeleting(false); };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteTask(deleteId);
      closeConfirm();
    } catch (err) {
      toast.error(getErrorMsg(err));
      setDeleting(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateTask(id, { status: newStatus });
    } catch (err) {
      toast.error(getErrorMsg(err));
    }
  };

  return (
    <>
      <Navbar title="My Tasks" subtitle={`${pagination.total} total tasks`} onMenuClick={onMenuToggle} />

      <div className="py-6 px-8 pb-10 max-w-[1320px] mx-auto max-md:p-4">
        {/* Toolbar */}
        <div className="flex items-center gap-4 flex-wrap mb-5 max-md:flex-col max-md:items-stretch">
          <TaskFilters filters={filters} onChange={setFilters} />
          <Button icon={<HiOutlinePlus />} onClick={openCreate}>
            New Task
          </Button>
        </div>

        {/* Task Table / List */}
        {loading ? (
          <Loader text="Loading tasks…" />
        ) : visible.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
            <span className="text-[56px] mb-3">📋</span>
            <h3 className="text-lg font-semibold text-text-primary m-0 mb-1">No tasks found</h3>
            <p className="text-sm text-text-muted m-0">Try adjusting your filters or create a new task.</p>
          </div>
        ) : (
          <div className="bg-card border border-border-custom rounded-2xl">
            <table className="w-full border-collapse max-[900px]:block max-[900px]:[&_thead]:hidden max-[900px]:[&_tbody]:block">
              <thead className="max-[900px]:hidden">
                <tr>
                  <th className="text-left py-3.5 px-5 text-xs font-bold uppercase tracking-[0.5px] text-text-muted bg-bg-elevated border-b border-border-custom rounded-tl-2xl">Task</th>
                  <th className="text-left py-3.5 px-5 text-xs font-bold uppercase tracking-[0.5px] text-text-muted bg-bg-elevated border-b border-border-custom">Priority</th>
                  <th className="text-left py-3.5 px-5 text-xs font-bold uppercase tracking-[0.5px] text-text-muted bg-bg-elevated border-b border-border-custom">Due Date</th>
                  <th className="text-left py-3.5 px-5 text-xs font-bold uppercase tracking-[0.5px] text-text-muted bg-bg-elevated border-b border-border-custom">Status</th>
                  <th className="text-center py-3.5 px-5 text-xs font-bold uppercase tracking-[0.5px] text-text-muted bg-bg-elevated border-b border-border-custom w-[100px] rounded-tr-2xl">Actions</th>
                </tr>
              </thead>
              <tbody className="max-[900px]:block">
                {visible.map((t) => (
                  <tr key={t.id} className="transition-colors duration-150 hover:bg-primary/[0.03] [&:not(:last-child)_td]:border-b [&:not(:last-child)_td]:border-border-custom max-[900px]:flex max-[900px]:flex-wrap max-[900px]:items-center max-[900px]:gap-2.5 max-[900px]:p-4 max-[900px]:px-5 max-[900px]:[&:not(:last-child)]:border-b max-[900px]:[&:not(:last-child)]:border-border-custom max-[900px]:[&:not(:last-child)_td]:!border-b-0">
                    {/* Title + description */}
                    <td className="py-4 px-5 align-middle text-sm min-w-[260px] max-[900px]:w-full max-[900px]:min-w-0 max-[900px]:p-0 max-[900px]:!border-none">
                      <div className="flex items-start gap-3">
                        <span className={`w-2.5 h-2.5 rounded-full shrink-0 mt-[5px] ${dotBg[t.status] || ''}`} />
                        <div>
                          <h4 className="text-sm font-semibold text-text-primary m-0 mb-0.5 leading-snug">{t.title}</h4>
                          {t.description && <p className="text-xs text-text-muted m-0 line-clamp-1 max-w-[340px]">{t.description}</p>}
                        </div>
                      </div>
                    </td>

                    {/* Priority */}
                    <td className="py-4 px-5 align-middle text-sm max-[900px]:p-0 max-[900px]:!border-none">
                      <span className={`inline-flex items-center gap-1.5 text-[12px] font-bold py-1.5 px-3.5 rounded-[20px] whitespace-nowrap capitalize ${badgeBg[t.priority] || ''}`}>
                        <span className={`w-2 h-2 rounded-full shrink-0 ${badgeDot[t.priority] || ''}`} />
                        {t.priority}
                      </span>
                    </td>

                    {/* Due date */}
                    <td className="py-4 px-5 align-middle text-sm max-[900px]:p-0 max-[900px]:!border-none">
                      {t.due_date ? (
                        <span className={`inline-flex items-center gap-1 text-[13px] whitespace-nowrap ${isOverdue(t.due_date) && t.status !== 'done' ? 'text-danger font-semibold' : 'text-text-muted'}`}>
                          <HiOutlineCalendar /> {formatDate(t.due_date)}
                        </span>
                      ) : (
                        <span className="text-[13px] text-text-muted opacity-40">—</span>
                      )}
                    </td>

                    {/* Status */}
                    <td className="py-4 px-5 align-middle text-sm max-[900px]:p-0 max-[900px]:!border-none">
                      <StatusPill
                        status={t.status}
                        onChange={(newStatus) => handleStatusChange(t.id, newStatus)}
                      />
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-5 align-middle text-sm text-center max-[900px]:p-0 max-[900px]:!border-none max-[900px]:ml-auto">
                      <div className="inline-flex items-center gap-2.5">
                        <button className="w-[34px] h-[34px] inline-grid place-items-center border-none rounded-lg bg-bg-elevated text-text-muted text-base cursor-pointer transition-all duration-150 hover:text-primary hover:bg-primary/10" onClick={() => openEdit(t)} title="Edit">
                          <HiOutlinePencil />
                        </button>
                        <button className="w-[34px] h-[34px] inline-grid place-items-center border-none rounded-lg bg-bg-elevated text-text-muted text-base cursor-pointer transition-all duration-150 hover:text-danger hover:bg-danger/10" onClick={() => handleDelete(t.id)} title="Delete">
                          <HiOutlineTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {!loading && pagination.totalPages > 1 && (
          <div className="flex items-center justify-center gap-1.5 pt-5 pb-2">
            <button
              className="min-w-[36px] h-9 inline-flex items-center justify-center border-[1.5px] border-border-custom rounded-[10px] bg-card text-text-secondary text-sm font-semibold font-[inherit] cursor-pointer transition-all duration-[180ms] hover:enabled:border-primary hover:enabled:text-primary hover:enabled:bg-primary/[0.06] disabled:opacity-35 disabled:cursor-not-allowed"
              disabled={pagination.page <= 1}
              onClick={() => goToPage(pagination.page - 1)}
            >
              <HiOutlineChevronLeft />
            </button>

            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                className={`min-w-[36px] h-9 inline-flex items-center justify-center border-[1.5px] rounded-[10px] text-sm font-semibold font-[inherit] cursor-pointer transition-all duration-[180ms] ${p === pagination.page ? 'bg-primary text-white border-primary hover:enabled:bg-primary-dark hover:enabled:text-white' : 'border-border-custom bg-card text-text-secondary hover:enabled:border-primary hover:enabled:text-primary hover:enabled:bg-primary/[0.06]'}`}
                onClick={() => goToPage(p)}
              >
                {p}
              </button>
            ))}

            <button
              className="min-w-[36px] h-9 inline-flex items-center justify-center border-[1.5px] border-border-custom rounded-[10px] bg-card text-text-secondary text-sm font-semibold font-[inherit] cursor-pointer transition-all duration-[180ms] hover:enabled:border-primary hover:enabled:text-primary hover:enabled:bg-primary/[0.06] disabled:opacity-35 disabled:cursor-not-allowed"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => goToPage(pagination.page + 1)}
            >
              <HiOutlineChevronRight />
            </button>

            <span className="ml-3 text-[13px] font-medium text-text-muted">
              Page {pagination.page} of {pagination.totalPages}
            </span>
          </div>
        )}
      </div>

      {/* Create / Edit modal */}
      <Modal open={modalOpen} onClose={closeModal} title={editing ? 'Edit Task' : 'New Task'}>
        <TaskForm initial={editing} onSubmit={handleSubmit} onCancel={closeModal} loading={saving} />
      </Modal>

      {/* Delete confirmation */}
      <ConfirmModal
        open={!!deleteId}
        onClose={closeConfirm}
        onConfirm={confirmDelete}
        title="Are you sure?"
        message="This task will be permanently deleted. This action cannot be undone."
        loading={deleting}
      />
    </>
  );
};

export default TasksPage;
