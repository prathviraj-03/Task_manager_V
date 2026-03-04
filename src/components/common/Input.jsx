const Input = ({
  label,
  error,
  icon,
  type = 'text',
  fullWidth = true,
  ...rest
}) => {
  return (
    <div className={`flex flex-col gap-1.5 ${fullWidth ? 'w-full' : ''} ${error ? 'group/error' : ''}`}>
      {label && <label className="text-[13px] font-semibold text-text-secondary">{label}</label>}
      <div className="relative flex items-center">
        {icon && <span className="absolute left-3.5 text-text-muted text-lg flex pointer-events-none">{icon}</span>}
        {type === 'textarea' ? (
          <textarea className={`w-full py-2.5 px-3.5 text-sm font-[inherit] border-[1.5px] rounded-xl bg-bg text-text-primary transition-all duration-200 ease-in-out placeholder:text-text-muted focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(99,102,241,0.12)] min-h-[90px] resize-y ${error ? 'border-danger focus:shadow-[0_0_0_3px_rgba(239,68,68,0.12)]' : 'border-border-custom'}`} {...rest} />
        ) : (
          <input className={`w-full py-2.5 px-3.5 text-sm font-[inherit] border-[1.5px] rounded-xl bg-bg text-text-primary transition-all duration-200 ease-in-out placeholder:text-text-muted focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(99,102,241,0.12)] ${icon ? 'pl-[42px]' : ''} ${error ? 'border-danger focus:shadow-[0_0_0_3px_rgba(239,68,68,0.12)]' : 'border-border-custom'}`} type={type} {...rest} />
        )}
      </div>
      {error && <span className="text-xs text-danger">{error}</span>}
    </div>
  );
};

export default Input;
