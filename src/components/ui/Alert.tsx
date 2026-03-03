import { useEffect } from 'react';
import clsx from 'clsx';

type AlertProps = {
  variant: 'success' | 'error';
  message: string;
  autoDismissMs?: number;
  onDismiss?: () => void;
};

export default function Alert({ variant, message, autoDismissMs = 5000, onDismiss }: AlertProps) {
  useEffect(() => {
    if (!onDismiss) return;
    const timer = setTimeout(onDismiss, autoDismissMs);
    return () => clearTimeout(timer);
  }, [autoDismissMs, onDismiss]);

  const role = variant === 'success' ? 'status' : 'alert';

  return (
    <div
      role={role}
      className={clsx('rounded border px-4 py-3 text-sm', {
        'bg-green-50 border-green-500 text-green-900': variant === 'success',
        'bg-red-50 border-red-500 text-red-900': variant === 'error'
      })}
    >
      {message}
    </div>
  );
}
