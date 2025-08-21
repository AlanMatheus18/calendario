import React, { useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle, X } from 'lucide-react';

const TOAST_TYPES = {
  success: {
    icon: CheckCircle,
    className: 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200 border-green-200 dark:border-green-800'
  },
  error: {
    icon: XCircle,
    className: 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200 border-red-200 dark:border-red-800'
  },
  warning: {
    icon: AlertCircle,
    className: 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 border-yellow-200 dark:border-yellow-800'
  }
};

function Toast({ toast, onClose }) {
  const { type, message, duration = 4000 } = toast;
  const config = TOAST_TYPES[type] || TOAST_TYPES.success;
  const IconComponent = config.icon;
  
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);
  
  return (
    <div className={`${config.className} border rounded-lg p-4 shadow-lg flex items-center gap-3 min-w-[300px] animate-slide-in`}>
      <IconComponent className="w-5 h-5 flex-shrink-0" />
      <p className="flex-1 text-sm font-medium">{message}</p>
      <button
        onClick={onClose}
        className="flex-shrink-0 p-1 hover:bg-black hover:bg-opacity-10 rounded transition-colors"
        aria-label="Fechar notificação"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

function ToastContainer({ toasts, onRemoveToast }) {
  return (
    <div className="fixed top-4 right-4 z-[60] space-y-2">
      {toasts.map((toast) => (
        <Toast 
          key={toast.id} 
          toast={toast} 
          onClose={() => onRemoveToast(toast.id)}
        />
      ))}
    </div>
  );
}

export default ToastContainer;