import { useState, useRef, useEffect } from 'react';
import { HiOutlineSearch, HiOutlineChevronDown } from 'react-icons/hi';
import { STATUS_OPTIONS, PRIORITY_OPTIONS } from '../../../utils/constants';

/* ── Reusable pill-dropdown (mirrors the StatusPill in the table) ── */
const PillDropdown = ({ value, onChange, options, placeholder, colorMap, dotMap }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = options.find((o) => o.value === value);

  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  /* trigger colours — muted when "all" is selected */
  const triggerClasses = current
    ? colorMap[current.value] || ''
    : 'bg-bg-elevated text-text-secondary';

  return (
    <div className="relative inline-block" ref={ref}>
      <button
        type="button"
        className={`inline-flex items-center gap-2 py-[7px] px-3.5 rounded-[20px] border-none cursor-pointer font-[inherit] text-[12px] font-bold transition-all duration-200 whitespace-nowrap hover:shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:-translate-y-px ${triggerClasses}`}
        onClick={() => setOpen(!open)}
      >
        {current && <span className={`w-2 h-2 rounded-full shrink-0 ${dotMap[current.value] || ''}`} />}
        <span>{current ? current.label : placeholder}</span>
        <HiOutlineChevronDown className={`text-sm transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <ul className="absolute top-[calc(100%+6px)] left-1/2 -translate-x-1/2 bg-card border border-border-custom rounded-[14px] shadow-[0_10px_32px_rgba(0,0,0,0.12)] list-none p-1.5 z-50 min-w-[160px] animate-[tl-dd-in_0.15s_ease]">
          {/* "All" option */}
          <li
            className={`flex items-center gap-2.5 py-2 px-3.5 rounded-[10px] text-[13px] font-medium text-text-secondary cursor-pointer transition-all duration-[120ms] whitespace-nowrap hover:bg-bg-elevated hover:text-text-primary ${!value ? 'bg-primary/[0.08] !text-primary !font-semibold' : ''}`}
            onClick={() => { onChange(''); setOpen(false); }}
          >
            <span className="w-2 h-2 rounded-full shrink-0 bg-text-muted/40" />
            <span>{placeholder}</span>
          </li>
          {options.map((o) => (
            <li
              key={o.value}
              className={`flex items-center gap-2.5 py-2 px-3.5 rounded-[10px] text-[13px] font-medium text-text-secondary cursor-pointer transition-all duration-[120ms] whitespace-nowrap hover:bg-bg-elevated hover:text-text-primary ${o.value === value ? 'bg-primary/[0.08] !text-primary !font-semibold' : ''}`}
              onClick={() => { onChange(o.value); setOpen(false); }}
            >
              <span className={`w-2 h-2 rounded-full shrink-0 ${dotMap[o.value] || ''}`} />
              <span>{o.label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

/* colour / dot maps */
const statusColor = { 'todo': 'bg-primary/10 text-primary', 'in-progress': 'bg-warning/10 text-warning', 'done': 'bg-success/10 text-success' };
const statusDot   = { 'todo': 'bg-primary', 'in-progress': 'bg-warning', 'done': 'bg-success' };
const priorityColor = { low: 'bg-success/10 text-success', medium: 'bg-warning/10 text-warning', high: 'bg-danger/10 text-danger' };
const priorityDot   = { low: 'bg-success', medium: 'bg-warning', high: 'bg-danger' };

const TaskFilters = ({ filters, onChange }) => {
  const set = (key, val) => onChange({ ...filters, [key]: val });

  return (
    <div className="flex items-center gap-3 flex-wrap flex-1 max-md:w-full">
      <div className="relative flex-1 min-w-[180px] max-md:w-full max-md:min-w-0">
        <HiOutlineSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted text-lg" />
        <input
          className="w-full py-[9px] pr-3.5 pl-[42px] border border-border-custom rounded-[10px] bg-bg text-sm text-text-primary transition-all duration-200 ease-in-out focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(99,102,241,0.1)] placeholder:text-text-muted"
          placeholder="Search tasks…"
          value={filters.search}
          onChange={(e) => set('search', e.target.value)}
        />
      </div>

      <div className="flex gap-2">
        <PillDropdown
          value={filters.status}
          onChange={(v) => set('status', v)}
          options={STATUS_OPTIONS}
          placeholder="All Status"
          colorMap={statusColor}
          dotMap={statusDot}
        />
        <PillDropdown
          value={filters.priority}
          onChange={(v) => set('priority', v)}
          options={PRIORITY_OPTIONS}
          placeholder="All Priority"
          colorMap={priorityColor}
          dotMap={priorityDot}
        />
      </div>
    </div>
  );
};

export default TaskFilters;
