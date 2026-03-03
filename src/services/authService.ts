import { MOCK_AUTH } from '../config/mockAuth';

type LoginInput = { email: string; password: string };
type LoginResult = { success: boolean; message?: string };

export async function login({ email, password }: LoginInput): Promise<LoginResult> {
  return new Promise<LoginResult>((resolve) => {
    setTimeout(() => {
      if (email === MOCK_AUTH.email && password === MOCK_AUTH.password) {
        resolve({ success: true, message: MOCK_AUTH.successMessage });
      } else {
        resolve({ success: false, message: MOCK_AUTH.errorMessage });
      }
    }, MOCK_AUTH.latencyMs);
  });
}
