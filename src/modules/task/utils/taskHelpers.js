import { STATUS_OPTIONS, PRIORITY_OPTIONS } from '../../../utils/constants';
import { isOverdue } from '../../../utils/helpers';

/**
 * Filter & sort helpers used by the task views.
 */

export const filterTasks = (tasks, { status, priority, search }) => {
  let result = [...tasks];

  if (status)   result = result.filter((t) => t.status === status);
  if (priority) result = result.filter((t) => t.priority === priority);
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.description?.toLowerCase().includes(q)
    );
  }

  return result;
};

export const getStatusLabel = (val) =>
  STATUS_OPTIONS.find((s) => s.value === val)?.label ?? val;

export const getPriorityLabel = (val) =>
  PRIORITY_OPTIONS.find((p) => p.value === val)?.label ?? val;

export const countByStatus = (tasks) => ({
  todo:         tasks.filter((t) => t.status === 'todo').length,
  'in-progress': tasks.filter((t) => t.status === 'in-progress').length,
  done:         tasks.filter((t) => t.status === 'done').length,
});

export const overdueCount = (tasks) =>
  tasks.filter((t) => t.status !== 'done' && isOverdue(t.due_date)).length;
