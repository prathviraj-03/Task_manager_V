const variantClasses = {
  primary:   'bg-primary text-white shadow-[0_2px_8px_rgba(99,102,241,0.25)] hover:not-disabled:bg-primary-dark hover:not-disabled:shadow-[0_4px_16px_rgba(99,102,241,0.35)] hover:not-disabled:-translate-y-px',
  secondary: 'bg-bg-elevated text-text-primary border border-border-custom hover:not-disabled:border-primary hover:not-disabled:text-primary',
  danger:    'bg-danger text-white hover:not-disabled:bg-[#dc2626] hover:not-disabled:-translate-y-px',
  ghost:     'bg-transparent text-text-secondary hover:not-disabled:bg-bg-elevated hover:not-disabled:text-text-primary',
};

const sizeClasses = {
  sm: 'py-1.5 px-3.5 text-[13px] rounded-lg',
  md: 'py-2.5 px-5 text-sm rounded-xl',
  lg: 'py-3.5 px-7 text-base rounded-xl',
};

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  icon,
  className = '',
  ...rest
}) => {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 border-none font-semibold cursor-pointer transition-all duration-200 ease-in-out whitespace-nowrap disabled:opacity-55 disabled:cursor-not-allowed ${variantClasses[variant] || ''} ${sizeClasses[size] || ''} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={loading || rest.disabled}
      {...rest}
    >
      {loading ? (
        <span className="w-[18px] h-[18px] border-2 border-white/30 border-t-white rounded-full animate-[btn-spin_0.6s_linear_infinite]" />
      ) : (
        <>
          {icon && <span className="flex items-center text-[1.15em]">{icon}</span>}
          {children}
        </>
      )}
    </button>
  );
};

export default Button;
