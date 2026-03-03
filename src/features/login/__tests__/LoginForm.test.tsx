import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import * as authService from '../../../services/authService';
import { MOCK_AUTH } from '../../../config/mockAuth';
import LoginForm from '../LoginForm';

const getEmailInput = () => screen.getAllByLabelText(/邮箱/i)[0] as HTMLInputElement;
const getPasswordInput = () => screen.getAllByLabelText(/密码/i)[0] as HTMLInputElement;

const setupForm = () => {
  const user = userEvent.setup();
  render(<LoginForm />);
  return { user };
};

describe('LoginForm', () => {
  it('disables submit until both fields filled', async () => {
    const { user } = setupForm();
    const button = screen.getAllByRole('button', { name: /登录/i })[0];

    expect(button).toBeDisabled();
    await user.type(getEmailInput(), MOCK_AUTH.email);
    expect(button).toBeDisabled();
    await user.type(getPasswordInput(), MOCK_AUTH.password);
    expect(button).toBeEnabled();
  });

  it('shows success alert and clears password', async () => {
    const { user } = setupForm();
    const loginSpy = vi.spyOn(authService, 'login').mockResolvedValue({ success: true, message: MOCK_AUTH.successMessage });

    await user.type(getEmailInput(), MOCK_AUTH.email);
    await user.type(getPasswordInput(), MOCK_AUTH.password);
    await user.click(screen.getAllByRole('button', { name: /登录/i })[0]);

    expect(screen.getAllByRole('status')[0]).toHaveTextContent('登录成功');
    await waitFor(() => expect(getPasswordInput()).toHaveValue(''));
    loginSpy.mockRestore();
  });

  it('shows error alert and focuses email on failure', async () => {
    const { user } = setupForm();
    const loginSpy = vi.spyOn(authService, 'login').mockResolvedValue({ success: false, message: MOCK_AUTH.errorMessage });

    await user.type(getEmailInput(), 'wrong@example.com');
    await user.type(getPasswordInput(), 'not-it');
    await user.click(screen.getAllByRole('button', { name: /登录/i })[0]);

    expect(screen.getAllByRole('alert')[0]).toHaveTextContent('登录失败，请重试');
    await waitFor(() => expect(getEmailInput()).toHaveFocus());
    loginSpy.mockRestore();
  });
});
