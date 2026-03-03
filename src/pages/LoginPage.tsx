import { FormEvent, useMemo, useState } from 'react';
import styles from './LoginPage.module.css';

const EMAIL_REGEX = /.+@.+\..+/;

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');

  const isValid = useMemo(() => EMAIL_REGEX.test(email) && code.length === 6, [email, code]);

  const handlePasswordChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 6);
    setCode(digitsOnly);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <div className={styles.wrapper}>
      <form
        className={styles.card}
        aria-labelledby="login-title"
        aria-label="Sign in"
        onSubmit={handleSubmit}
      >
        <h1 id="login-title" className={styles.title}>Sign in</h1>
        <label className={styles.label}>
          Email address
          <input
            className={styles.input}
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <label className={styles.label}>
          6-digit password
          <input
            className={styles.input}
            type="text"
            name="password"
            inputMode="numeric"
            pattern="[0-9]{6}"
            autoComplete="one-time-code"
            value={code}
            onChange={(event) => handlePasswordChange(event.target.value)}
            required
          />
          <small className={styles.helper}>Enter exactly six digits.</small>
        </label>
        <button className={styles.button} type="submit" disabled={!isValid}>
          Log in
        </button>
      </form>
    </div>
  );
}
