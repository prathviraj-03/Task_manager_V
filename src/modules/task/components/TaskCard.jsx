import { HiOutlineCalendar, HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi';
import { formatDate, isOverdue } from '../../../utils/helpers';

const statusAccentColor = {
  'todo':        'bg-primary',
  'in-progress': 'bg-warning',
  'done':        'bg-success',
};

const priorityBadge = {
  low:    'bg-success/10 text-success',
  medium: 'bg-warning/10 text-warning',
  high:   'bg-danger/10 text-danger',
};

const statusSelectStyle = {
  'todo':        'bg-primary/10 text-primary',
  'in-progress': 'bg-warning/10 text-warning',
  'done':        'bg-success/10 text-success',
};

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  return (
    <div className={`bg-card border border-border-custom rounded-2xl p-5 flex flex-col gap-3 transition-all duration-200 ease-in-out relative hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 ${task.status === 'done' ? 'opacity-75' : ''}`}>
      {/* left accent bar */}
      <div className={`absolute left-0 top-3 bottom-3 w-1 rounded-r ${statusAccentColor[task.status] || ''} ${task.status === 'done' ? 'opacity-60' : ''}`} />

      {/* top row */}
      <div className="flex items-center justify-between">
        <span className={`text-[11px] font-bold uppercase tracking-[0.5px] py-[3px] px-2.5 rounded-full ${priorityBadge[task.priority] || ''}`}>{task.priority}</span>
        <div className="flex gap-1">
          <button className="w-8 h-8 grid place-items-center border-none rounded-lg bg-bg-elevated text-text-muted text-base cursor-pointer transition-all duration-150 ease-in-out hover:text-primary hover:bg-primary/10" onClick={() => onEdit(task)} title="Edit"><HiOutlinePencil /></button>
          <button className="w-8 h-8 grid place-items-center border-none rounded-lg bg-bg-elevated text-text-muted text-base cursor-pointer transition-all duration-150 ease-in-out hover:text-danger hover:bg-danger/10" onClick={() => onDelete(task.id)} title="Delete"><HiOutlineTrash /></button>
        </div>
      </div>

      {/* body */}
      <h4 className="text-[15px] font-semibold text-text-primary m-0 leading-[1.4]">{task.title}</h4>
      {task.description && <p className="text-[13px] text-text-muted m-0 line-clamp-2">{task.description}</p>}

      {/* bottom */}
      <div className="flex items-center justify-between mt-auto">
        {task.due_date && (
          <span className={`flex items-center gap-1 text-xs ${isOverdue(task.due_date) && task.status !== 'done' ? 'text-danger font-semibold' : 'text-text-muted'}`}>
            <HiOutlineCalendar /> {formatDate(task.due_date)}
          </span>
        )}

        <select
          className={`text-xs font-semibold py-1 px-2.5 rounded-lg border-none cursor-pointer appearance-none ${statusSelectStyle[task.status] || ''}`}
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
        >
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>
    </div>
  );
};

export default TaskCard;
