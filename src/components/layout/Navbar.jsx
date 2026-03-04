import { HiOutlineMenu } from 'react-icons/hi';
import { useAuth } from '../../modules/auth/hooks/useAuth';

const Navbar = ({ title, subtitle, onMenuClick }) => {
  const { user } = useAuth();

  return (
    <header className="flex items-center justify-between py-4 px-8 bg-card border-b border-border-custom sticky top-0 z-50 backdrop-blur-[10px] max-md:py-3 max-md:px-4">
      <div className="flex items-center gap-3 min-w-0">
        <button className="hidden max-md:flex items-center justify-center w-10 h-10 rounded-xl bg-bg-elevated border-none text-xl text-text-primary cursor-pointer shrink-0 transition-colors duration-150 hover:bg-primary/10 hover:text-primary active:scale-95" onClick={onMenuClick}><HiOutlineMenu /></button>
        <div className="min-w-0">
          <h1 className="text-2xl max-md:text-xl font-bold text-text-primary m-0 truncate">{title}</h1>
          {subtitle && <p className="text-sm max-md:text-xs text-text-muted mt-0.5 truncate">{subtitle}</p>}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark text-white grid place-items-center font-bold text-base">{user?.name?.charAt(0).toUpperCase()}</div>
      </div>
    </header>
  );
};

export default Navbar;
