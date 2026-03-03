import { FormEvent, useRef, useState } from 'react';
import TextInput from '../../components/ui/TextInput';
import Button from '../../components/ui/Button';
import Alert from '../../components/ui/Alert';
import { login } from '../../services/authService';
import { MOCK_AUTH } from '../../config/mockAuth';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alert, setAlert] = useState<{ variant: 'success' | 'error'; message: string } | null>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const submitDisabled = !email.trim() || !password.trim() || isSubmitting;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitDisabled) return;

    setIsSubmitting(true);
    setAlert(null);

    const result = await login({ email, password });
    setPassword('');

    if (result.success) {
      setAlert({ variant: 'success', message: result.message ?? MOCK_AUTH.successMessage });
    } else {
      setAlert({ variant: 'error', message: result.message ?? MOCK_AUTH.errorMessage });
      emailRef.current?.focus();
    }

    setIsSubmitting(false);
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit} noValidate>
      {alert && (
        <Alert
          variant={alert.variant}
          message={alert.message}
          autoDismissMs={5000}
          onDismiss={() => setAlert(null)}
        />
      )}

      <label className="flex flex-col gap-1">
        邮箱
        <TextInput
          ref={emailRef}
          type="email"
          name="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={alert?.variant === 'error'}
        />
      </label>

      <label className="flex flex-col gap-1">
        密码
        <TextInput
          type="password"
          name="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>

      <Button type="submit" disabled={submitDisabled} aria-disabled={submitDisabled}>
        {isSubmitting ? '登录中…' : '登录'}
      </Button>
    </form>
  );
}
