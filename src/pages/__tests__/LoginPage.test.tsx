import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import LoginPage from '../LoginPage';

describe('LoginPage', () => {
  it('renders branding header and login form fields', () => {
    render(<LoginPage />);
    expect(screen.getByRole('heading', { name: /欢迎登录/i })).toBeInTheDocument();
    expect(screen.getAllByLabelText(/邮箱/i)[0]).toBeInTheDocument();
    expect(screen.getAllByLabelText(/密码/i)[0]).toBeInTheDocument();
  });
});
