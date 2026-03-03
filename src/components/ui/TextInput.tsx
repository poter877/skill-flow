import { forwardRef, InputHTMLAttributes } from 'react';
import clsx from 'clsx';

type Props = InputHTMLAttributes<HTMLInputElement>;

const TextInput = forwardRef<HTMLInputElement, Props>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    {...props}
    className={clsx(
      'w-full rounded border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500',
      className
    )}
  />
));

TextInput.displayName = 'TextInput';

export default TextInput;
