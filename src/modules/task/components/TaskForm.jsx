import { useState, useEffect, useRef } from 'react';
import { STATUS_OPTIONS, PRIORITY_OPTIONS } from '../../../utils/constants';
import Input from '../../../components/common/Input';
import Button from '../../../components/common/Button';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { HiOutlineCalendar, HiOutlineChevronDown, HiOutlineFlag, HiOutlineClipboardCheck } from 'react-icons/hi';

const emptyForm = { title: '', description: '', priority: 'medium', dueDate: null, status: 'todo' };

const parseDate = (val) => {
  if (!val) return null;
  const d = new Date(val);
  return isNaN(d.getTime()) ? null : d;
};

const formatYMD = (date) => {
  if (!date) return '';
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

/* priority color map */
const PRIORITY_COLORS = { high: 'var(--danger)', medium: 'var(--warning)', low: 'var(--success)' };
const STATUS_COLORS   = { todo: 'var(--primary)', 'in-progress': 'var(--warning)', done: 'var(--success)' };

/* ── Custom Dropdown Component ── */
const CustomSelect = ({ label, icon, value, options, colorMap, onChange, name }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const selected = options.find((o) => o.value === value);
  const color = colorMap?.[value] || 'var(--text-primary)';

  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[13px] font-semibold text-text-secondary">{label}</label>
      <div className="relative" ref={ref}>
        <button type="button" className="w-full flex items-center justify-between py-2.5 px-3.5 border-[1.5px] border-border-custom rounded-xl bg-bg text-sm font-[inherit] text-text-primary cursor-pointer transition-all duration-200 ease-in-out gap-2 hover:border-primary focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(99,102,241,0.12)]" onClick={() => setOpen(!open)}>
          <span className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: color }} />
            {icon && <span className="flex text-base text-text-muted">{icon}</span>}
            <span className="font-semibold">{selected?.label || value}</span>
          </span>
          <HiOutlineChevronDown className={`text-base text-text-muted shrink-0 transition-transform duration-200 ease-in-out ${open ? 'rotate-180' : ''}`} />
        </button>
        {open && (
          <ul className="absolute top-[calc(100%+6px)] left-0 right-0 bg-card border border-border-custom rounded-[14px] shadow-[0_10px_32px_rgba(0,0,0,0.12)] list-none p-1.5 z-50 animate-[csSlideIn_0.15s_ease]">
            {options.map((o) => (
              <li
                key={o.value}
                className={`flex items-center gap-2.5 py-2.5 px-3.5 rounded-[10px] text-sm cursor-pointer transition-all duration-150 ease-in-out ${o.value === value ? 'bg-primary/[0.08] text-primary font-semibold' : 'font-medium text-text-secondary hover:bg-bg-elevated hover:text-text-primary'}`}
                onClick={() => { onChange({ target: { name, value: o.value } }); setOpen(false); }}
              >
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: colorMap?.[o.value] || 'var(--text-muted)' }} />
                <span>{o.label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

const TaskForm = ({ initial, onSubmit, onCancel, loading }) => {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initial) {
      setForm({
        title:       initial.title || '',
        description: initial.description || '',
        priority:    initial.priority || 'medium',
        dueDate:     parseDate(initial.due_date),
        status:      initial.status || 'todo',
      });
    } else {
      setForm(emptyForm);
    }
  }, [initial]);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, dueDate: formatYMD(form.dueDate) });
  };

  return (
    <form className="flex flex-col gap-[18px]" onSubmit={handleSubmit}>
      <Input
        label="Title"
        name="title"
        placeholder="What needs to be done?"
        value={form.title}
        onChange={handleChange}
        required
      />

      <Input
        label="Description"
        name="description"
        type="textarea"
        placeholder="Add details…"
        value={form.description}
        onChange={handleChange}
      />

      <div className="grid grid-cols-2 gap-3.5">
        <CustomSelect
          label="Priority"
          name="priority"
          icon={<HiOutlineFlag />}
          value={form.priority}
          options={PRIORITY_OPTIONS}
          colorMap={PRIORITY_COLORS}
          onChange={handleChange}
        />

        {initial && (
          <CustomSelect
            label="Status"
            name="status"
            icon={<HiOutlineClipboardCheck />}
            value={form.status}
            options={STATUS_OPTIONS}
            colorMap={STATUS_COLORS}
            onChange={handleChange}
          />
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-[13px] font-semibold text-text-secondary">Due Date</label>
        <div className="relative [&_.react-datepicker-wrapper]:w-full [&_.react-datepicker__input-container]:w-full [&_.react-datepicker__close-icon]:right-2 [&_.react-datepicker__close-icon::after]:bg-text-muted [&_.react-datepicker__close-icon::after]:text-sm [&_.react-datepicker__close-icon::after]:w-[18px] [&_.react-datepicker__close-icon::after]:h-[18px] [&_.react-datepicker__close-icon::after]:leading-4">
          <HiOutlineCalendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lg text-text-muted pointer-events-none z-[1]" />
          <DatePicker
            selected={form.dueDate}
            onChange={(date) => setForm((f) => ({ ...f, dueDate: date }))}
            dateFormat="MMM dd, yyyy"
            placeholderText="Pick a date…"
            className="w-full py-2.5 pr-3.5 pl-[42px] border-[1.5px] border-border-custom rounded-xl bg-bg text-sm font-[inherit] text-text-primary transition-all duration-200 ease-in-out cursor-pointer focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(99,102,241,0.12)] placeholder:text-text-muted"
            minDate={new Date()}
            isClearable
            showPopperArrow={false}
            popperPlacement="bottom-start"
          />
        </div>
      </div>

      <div className="flex justify-end gap-2.5 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" loading={loading}>
          {initial ? 'Update Task' : 'Create Task'}
        </Button>
      </div>
    </form>
  );
};

export default TaskForm;
