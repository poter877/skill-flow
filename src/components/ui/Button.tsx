import { ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

type Props = ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({ className, disabled, ...props }: Props) {
  return (
    <button
      {...props}
      disabled={disabled}
      className={clsx(
        'px-4 py-2 rounded font-medium transition-colors',
        disabled ? 'bg-neutral-400 cursor-not-allowed text-white' : 'bg-blue-600 text-white hover:bg-blue-500',
        className
      )}
    />
  );
}
