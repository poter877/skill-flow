import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Alert from '../Alert';

describe('Alert', () => {
  it('renders success variant with role=status and auto-dismiss callback', async () => {
    vi.useFakeTimers();
    const onDismiss = vi.fn();
    render(<Alert variant="success" message="登录成功" autoDismissMs={5000} onDismiss={onDismiss} />);
    expect(screen.getByRole('status')).toHaveTextContent('登录成功');
    await vi.advanceTimersByTimeAsync(5000);
    expect(onDismiss).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it('renders error variant with role=alert without auto-dismiss when no handler', () => {
    render(<Alert variant="error" message="错误" />);
    expect(screen.getByRole('alert')).toHaveTextContent('错误');
  });
});
