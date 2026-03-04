const iconColorMap = {
  primary: 'bg-primary/10 text-primary',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  danger:  'bg-danger/10 text-danger',
  info:    'bg-info/10 text-info',
};

const StatsCard = ({ icon, label, value, color = 'primary' }) => (
  <div className="bg-card border border-border-custom rounded-2xl py-5 px-[22px] flex items-center gap-4 transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
    <div className={`w-12 h-12 rounded-[14px] grid place-items-center text-2xl shrink-0 ${iconColorMap[color] || ''}`}>{icon}</div>
    <div className="flex flex-col">
      <span className="text-[28px] font-bold text-text-primary leading-[1.1]">{value ?? '—'}</span>
      <span className="text-[13px] text-text-muted mt-0.5">{label}</span>
    </div>
  </div>
);

export default StatsCard;
