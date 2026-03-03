import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders placeholder copy', () => {
    render(<App />);
    expect(screen.getByText(/login demo coming soon/i)).toBeInTheDocument();
  });
});
