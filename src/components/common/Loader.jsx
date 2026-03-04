const spinnerSizes = {
  sm: 'w-[22px] h-[22px]',
  md: 'w-9 h-9',
  lg: 'w-[50px] h-[50px]',
};

const Loader = ({ size = 'md', text }) => (
  <div className="flex flex-col items-center justify-center gap-3.5 p-12">
    <div className={`border-3 border-border-custom border-t-primary rounded-full animate-[spin_0.7s_linear_infinite] ${spinnerSizes[size] || ''}`} />
    {text && <p className="text-sm text-text-muted">{text}</p>}
  </div>
);

export default Loader;
