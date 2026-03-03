# Login Page Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use executing-plans to implement this plan task-by-task.

**Goal:** Build a React login page with email and six-digit numeric password inputs plus an inert login button that only enables when both inputs are valid.

**Architecture:** Render a `LoginPage` component as the entire app, using controlled React inputs with inline validation and CSS modules for styling. The root `App` simply hosts `LoginPage`, and `main.tsx` mounts it into `#root` with a minimal global stylesheet.

**Tech Stack:** React 19, TypeScript, Vite, CSS Modules, Vitest, @testing-library/react, @testing-library/user-event.

---

### Task 1: Implement `LoginPage` component with validation

**Files:**
- Create: `src/pages/LoginPage.test.tsx`
- Create: `src/pages/LoginPage.tsx`
- Create: `src/pages/LoginPage.module.css`

**Step 1: Write the failing test**

```tsx
// src/pages/LoginPage.test.tsx
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginPage } from './LoginPage';

describe('LoginPage', () => {
  beforeEach(() => {
    render(<LoginPage />);
  });

  it('only enables the button when email and six digits are valid', async () => {
    const user = userEvent.setup();
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/6-digit password/i);
    const button = screen.getByRole('button', { name: /log in/i });

    expect(button).toBeDisabled();

    await user.type(emailInput, 'demo@example');
    await user.type(passwordInput, '12ab34');
    expect(button).toBeDisabled();
    expect(passwordInput).toHaveValue('1234');

    await user.clear(emailInput);
    await user.type(emailInput, 'demo@example.com');
    await user.type(passwordInput, '5676');
    expect(button).toBeEnabled();

    await user.type(passwordInput, '89');
    expect(passwordInput).toHaveValue('123456');
    expect(button).toBeEnabled();
  });

  it('prevents default submission when clicking Log in', async () => {
    const user = userEvent.setup();
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/6-digit password/i);
    const form = screen.getByRole('form', { name: /sign in/i });
    const button = screen.getByRole('button', { name: /log in/i });

    await user.type(emailInput, 'demo@example.com');
    await user.type(passwordInput, '123456');

    const submitSpy = vi.fn((event: SubmitEvent) => {
      expect(event.defaultPrevented).toBe(true);
    });
    form.addEventListener('submit', submitSpy);

    await user.click(button);

    expect(submitSpy).toHaveBeenCalledTimes(1);
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npm run test -- src/pages/LoginPage.test.tsx`
Expected: FAIL with "Cannot find module './LoginPage'".

**Step 3: Write minimal implementation**

```tsx
// src/pages/LoginPage.tsx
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
            type="password"
            name="password"
            inputMode="numeric"
            pattern="\d{6}"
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
```

**Step 4: Add styles module**

```css
/* src/pages/LoginPage.module.css */
.wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at top, #f8fafc, #dbeafe);
  padding: 1.5rem;
}

.card {
  width: min(420px, 100%);
  background: #ffffff;
  border-radius: 1rem;
  padding: 2.5rem;
  box-shadow: 0 10px 35px rgba(15, 23, 42, 0.12);
  display: grid;
  gap: 1.25rem;
}

.title {
  font-size: 1.75rem;
  margin: 0;
  color: #0f172a;
}

.label {
  font-weight: 600;
  color: #0f172a;
  display: grid;
  gap: 0.35rem;
}

.input {
  border: 1px solid #cbd5f5;
  border-radius: 0.5rem;
  padding: 0.75rem 1rem;
  font-size: 1rem;
}

.input:focus {
  outline: 2px solid #2563eb;
  border-color: transparent;
}

.helper {
  color: #64748b;
}

.button {
  border: none;
  border-radius: 999px;
  background: #2563eb;
  color: #fff;
  font-weight: 600;
  padding: 0.85rem 1.5rem;
  cursor: pointer;
  transition: opacity 150ms ease;
}

.button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

**Step 5: Run test to verify it passes**

Run: `npm run test -- src/pages/LoginPage.test.tsx`
Expected: PASS (2 suites, 2 tests).

**Step 6: Commit**

```bash
git add src/pages/LoginPage.tsx src/pages/LoginPage.module.css src/pages/LoginPage.test.tsx
git commit -m "feat: add validated login page"
```

---

### Task 2: Wire `LoginPage` into `App` and entrypoint

**Files:**
- Create: `src/App.test.tsx`
- Create: `src/App.tsx`
- Create: `src/main.tsx`
- Create: `src/index.css`

**Step 1: Write the failing test**

```tsx
// src/App.test.tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders the login heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /sign in/i })).toBeInTheDocument();
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npm run test -- src/App.test.tsx`
Expected: FAIL with "Cannot find module './App'".

**Step 3: Write minimal implementation**

```tsx
// src/App.tsx
import { LoginPage } from './pages/LoginPage';

function App() {
  return <LoginPage />;
}

export default App;
```

**Step 4: Create entrypoint and global styles**

```tsx
// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

```css
/* src/index.css */
:root {
  font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  color: #0f172a;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  background: #f1f5f9;
}
```

**Step 5: Run test to verify it passes**

Run: `npm run test -- src/App.test.tsx`
Expected: PASS (1 suite, 1 test).

**Step 6: Run full suite and dev server smoke-check**

Commands:
- `npm run test`
- `npm run dev` (verify page renders in browser, button disabled until inputs valid)

**Step 7: Commit**

```bash
git add src/App.tsx src/App.test.tsx src/main.tsx src/index.css
git commit -m "feat: wire login page entrypoint"
```

---

After completing these tasks and commits, proceed with finishing-a-development-branch skill for integration.
