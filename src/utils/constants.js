/* ── Status ── */
export const STATUS = {
  TODO:        'todo',
  IN_PROGRESS: 'in-progress',
  DONE:        'done',
};

export const STATUS_OPTIONS = [
  { value: 'todo',        label: 'To Do',        color: '#6366f1' },
  { value: 'in-progress', label: 'In Progress',  color: '#f59e0b' },
  { value: 'done',        label: 'Done',          color: '#22c55e' },
];

/* ── Priority ── */
export const PRIORITY = {
  LOW:    'low',
  MEDIUM: 'medium',
  HIGH:   'high',
};

export const PRIORITY_OPTIONS = [
  { value: 'low',    label: 'Low',    color: '#22c55e' },
  { value: 'medium', label: 'Medium', color: '#f59e0b' },
  { value: 'high',   label: 'High',   color: '#ef4444' },
];

/* ── Roles ── */
export const ROLES = {
  USER:  'user',
  ADMIN: 'admin',
};
