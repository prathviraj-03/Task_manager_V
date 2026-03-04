import { HiOutlineExclamation } from 'react-icons/hi';

const ConfirmModal = ({ open, onClose, onConfirm, title = 'Are you sure?', message = '', loading = false }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/45 backdrop-blur-[4px] flex items-center justify-center z-[1000] animate-[confirm-fade_0.15s_ease]" onClick={onClose}>
      <div className="bg-card rounded-[20px] w-[90%] max-w-[400px] pt-8 px-7 pb-6 text-center shadow-[0_24px_48px_rgba(0,0,0,0.15)] animate-[confirm-slide_0.2s_ease]" onClick={(e) => e.stopPropagation()}>
        <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-full bg-danger/10 text-danger text-[28px]">
          <HiOutlineExclamation />
        </div>
        <h3 className="text-lg font-bold text-text-primary mb-2">{title}</h3>
        {message && <p className="text-sm text-text-secondary mb-6 leading-relaxed">{message}</p>}
        <div className="flex gap-3 justify-center">
          <button className="flex-1 py-2.5 px-5 border-none rounded-xl text-sm font-semibold cursor-pointer transition-all duration-150 ease-in-out bg-bg-elevated text-text-secondary hover:not-disabled:bg-border-custom hover:not-disabled:text-text-primary disabled:opacity-60 disabled:cursor-not-allowed" onClick={onClose} disabled={loading}>
            Cancel
          </button>
          <button className="flex-1 py-2.5 px-5 border-none rounded-xl text-sm font-semibold cursor-pointer transition-all duration-150 ease-in-out bg-danger text-white hover:not-disabled:bg-[#dc2626] hover:not-disabled:shadow-[0_4px_12px_rgba(239,68,68,0.3)] disabled:opacity-60 disabled:cursor-not-allowed" onClick={onConfirm} disabled={loading}>
            {loading ? 'Deleting…' : 'Yes, Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
