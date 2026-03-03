import '@testing-library/jest-dom/vitest';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginPage } from './LoginPage';


afterEach(() => {
  cleanup();
});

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

    let submitEvent: SubmitEvent | null = null;
    const handleSubmit = vi.fn((event: SubmitEvent) => {
      submitEvent = event;
    });

    form.addEventListener('submit', handleSubmit);

    await user.click(button);

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    expect(submitEvent).not.toBeNull();
    expect(submitEvent?.defaultPrevented).toBe(true);
  });
});
