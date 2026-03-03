import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders login page heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /欢迎登录/i })).toBeInTheDocument();
  });
});
