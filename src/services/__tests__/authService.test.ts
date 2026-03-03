import { describe, expect, it, vi } from 'vitest';
import { login } from '../authService';
import { MOCK_AUTH } from '../../config/mockAuth';

describe('authService.login', () => {
  it('resolves success for valid credentials after configured latency', async () => {
    vi.useFakeTimers();
    const promise = login({ email: MOCK_AUTH.email, password: MOCK_AUTH.password });
    await vi.advanceTimersByTimeAsync(MOCK_AUTH.latencyMs);
    await expect(promise).resolves.toEqual({ success: true, message: MOCK_AUTH.successMessage });
    vi.useRealTimers();
  });

  it('resolves failure for invalid credentials', async () => {
    vi.useFakeTimers();
    const promise = login({ email: 'wrong@example.com', password: 'nope' });
    await vi.advanceTimersByTimeAsync(MOCK_AUTH.latencyMs);
    await expect(promise).resolves.toEqual({ success: false, message: MOCK_AUTH.errorMessage });
    vi.useRealTimers();
  });
});
