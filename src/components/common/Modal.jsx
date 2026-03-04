import { HiOutlineX } from 'react-icons/hi';

const sizeClasses = {
  sm: 'max-w-[400px]',
  md: 'max-w-[520px]',
  lg: 'max-w-[680px]',
};

const Modal = ({ open, onClose, title, children, size = 'md' }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/45 backdrop-blur-[4px] flex items-center justify-center z-[999] animate-[fade-in_0.15s_ease]" onClick={onClose}>
      <div className={`bg-card rounded-[20px] w-[90%] max-h-[90vh] overflow-y-auto shadow-[0_24px_48px_rgba(0,0,0,0.15)] animate-[slide-up_0.2s_ease] ${sizeClasses[size] || ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between pt-5 px-6">
          <h2 className="text-xl font-bold text-text-primary m-0">{title}</h2>
          <button className="w-9 h-9 flex items-center justify-center border-none rounded-[10px] bg-bg-elevated text-text-secondary text-xl cursor-pointer transition-all duration-150 ease-in-out hover:bg-danger hover:text-white" onClick={onClose}>
            <HiOutlineX />
          </button>
        </div>
        <div className="pt-5 px-6 pb-6">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
